# Synchronization & Performance

This document describes how WatchParty keeps video playback aligned across participants, the timestamp math used on the client, and the performance choices built into the stack.

## How Playback Synchronization Works

```mermaid
sequenceDiagram
    participant Host
    participant Server as Socket.IO Server
    participant DB as MongoDB
    participant Viewer

    Viewer->>Server: join-room (roomCode)
    Server->>Viewer: room-state { video, hostId, playbackState }
    Host->>Server: playback-action { action, currentTime, isPlaying }
    Server->>DB: Validate host & save playbackState
    Server->>Viewer: playback-update { ...playbackState, sentAt, action }
    Viewer->>Viewer: Compensate elapsed time & reconcile if drift > 0.5 s
```

1. A user creates a room and becomes its host.
2. Other users join using the 12-character room invite code.
3. The server emits `room-state` with the current `video`, `hostId`, and persisted `playbackState` (`currentTime`, `updatedAt`, `isPlaying`).
4. When the host plays, pauses, or commits a seek, the client emits `playback-action`.
5. The server verifies that the sender matches `room.hostId`, checks that `action`, `currentTime`, and `isPlaying` are valid and consistent, and persists `playbackState` to MongoDB.
6. The server captures `sentAt = Date.now()` and broadcasts `playback-update` to the other sockets in the room (`socket.to(roomCode)`).
7. Each viewer reconciles its `<video>` element using the calculations below.

## Sync Calculations

Rather than jumping every viewer to a stale timestamp, WatchParty compensates for network and join delay using the timestamp carried on each `playbackState` update (see `client/src/components/Video/VideoPlayer.jsx`).

### 1. Reference timestamp (`t_ref`)

For live `playback-update` events, the server attaches `sentAt = Date.now()` right before broadcasting. For initial `room-state` payloads (when a user joins or refreshes), the client falls back to `playbackState.updatedAt` stored in MongoDB:

```js
const timestamp = Number.isFinite(playbackState.sentAt)
  ? playbackState.sentAt
  : new Date(playbackState.updatedAt).getTime();
```

### 2. Elapsed-time compensation (`Δt`)

When playback is active (`isPlaying === true`), the client calculates how many seconds have elapsed since the server recorded/sent that state. Clamping with `Math.max(0, ...)` prevents negative jumps if a client clock trails slightly behind the server clock:

$$
\Delta t = \begin{cases} \max\!\left(0,\ \dfrac{\text{Date.now()} - t_{\text{ref}}}{1000}\right) & \text{if } \text{isPlaying} = \text{true} \\ 0 & \text{if } \text{isPlaying} = \text{false} \end{cases}
$$

### 3. Target playback position (`t_target`)

The target timestamp adds elapsed playback time and caps it at the video's duration once metadata has loaded:

$$
t_{\text{target}} = \min\!\left(t_{\text{state}} + \Delta t,\ \text{duration}\right)
$$

*(If `duration` is not yet known or `<= 0`, the raw `currentTime + elapsedSeconds` value is used.)*

### 4. Drift correction threshold (`0.5 s` deadband)

The client only forces a seek on the `<video>` element when local drift exceeds half a second:

$$
\left| t_{\text{local}} - t_{\text{target}} \right| > 0.5\text{ s} \implies \text{video.currentTime} = t_{\text{target}}
$$

Play/pause transitions are likewise applied only when the element's actual state disagrees (`isPlaying && video.paused`, or `!isPlaying && !video.paused`).

### Worked Examples

- **Live viewer (smooth playback):** The host presses play at `120.0 s`. A viewer receives the broadcast `350 ms` later while their player is at `120.1 s`. The computed target is `120.35 s`. Drift is `|120.1 - 120.35| = 0.25 s ≤ 0.5 s`, so playback continues smoothly without a jarring seek.
- **Late joiner (instant catch-up):** A viewer joins `18 s` later at `0.0 s`. Drift is `|0.0 - 138.0| = 18.0 s > 0.5 s`, so their player immediately seeks to `138.0 s`.

> **Clock-skew note:** The calculation compares `Date.now()` on the client directly against the server's `sentAt` / `updatedAt` without NTP-style round-trip offset estimation, so accuracy depends on reasonably synced system clocks.

## Performance Optimizations

- **Event-driven sync (no polling):** Playback updates are emitted only on explicit host actions (`play`, `pause`, `seek`) rather than periodic heartbeat intervals over Socket.IO.
- **Local-first scrubbing:** Dragging the seek slider (`onChange`) updates only the host's local player; the `playback-action` socket event and MongoDB write fire once on pointer release (`onPointerUp`).
- **`0.5 s` drift deadband:** Prevents micro-seeks that trigger repeated browser frame decoding and re-buffering during normal playback.
- **Sender exclusion:** Broadcasts use `socket.to(roomCode).emit(...)`, skipping the host so their player is never redundantly corrected.
- **Minimal database queries:** Hot paths use field projections (`.select("roomCode video.title createdAt")` for hosted rooms, `.select("_id")` for rooms and `.select("username")` for senders in chat).
- **Redis OTP store with atomic Lua scripts:** Pending registrations live in Redis hashes with a 300 s TTL (`EXPIRE`) and single-round-trip Lua scripts for attempt counting and one-time OTP consumption — keeping unverified signups out of MongoDB and preventing race conditions.
- **Deduplicated token refresh:** `refreshAccessToken()` shares one in-flight promise across concurrent `401` responses so parallel API calls trigger only a single refresh request.
- **Scoped WebSocket lifecycle:** Socket connections are established only inside an active Watch Room and cleanly emit `leave-room` before disconnecting on unmount.

> For the overall system layout and file tree, see [Architecture](architecture.md).
