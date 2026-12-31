# Architecture

WatchParty uses a client-server architecture built around React, Express, Socket.IO, MongoDB, and Redis.

## System Overview

```mermaid
flowchart LR
    Client["React Client (Vite + Tailwind)"]
    API["Express 5 REST API"]
    WS["Socket.IO Server"]
    DB["MongoDB (Mongoose)"]
    Redis["Redis (ioredis)"]
    SMTP["SMTP / Nodemailer"]

    Client -- "Auth & Room REST calls" --> API
    Client <-- "Playback, Chat & Presence" --> WS
    API --> DB
    API --> Redis
    API --> SMTP
    WS --> DB
```

- **Client (`client/`):** React 19 single-page app providing the landing page, auth/OTP dialogs, protected watch room UI, live chat, and host dashboard.
- **REST API (`server/src/routes/`):** Handles user registration, email OTP verification, JWT authentication, refresh-token rotation, and room CRUD operations.
- **Socket.IO (`server/src/socket/socket.js`):** Manages authenticated WebSocket connections, room membership, live participant counts, real-time chat messages, and host-controlled playback synchronization.
- **MongoDB (`server/src/models/`):** Persists user accounts and active rooms (including video metadata and the latest `playbackState`).
- **Redis (`server/src/utils/redis.utils.js`):** Stores pending registrations and hashed OTPs with a 300-second TTL so unverified signups never pollute MongoDB.
- **Email (`server/src/utils/email.utils.js`):** Sends 6-digit verification codes during registration via Nodemailer.

## Authentication & Session Flow

1. **Registration & OTP:** Submitting signup stores the username, bcrypt password hash, and hashed OTP in a Redis hash (`EXPIRE 300`) and sends the OTP email.
2. **Atomic verification:** OTP attempt increments and single-use OTP consumption run via Redis Lua scripts (`redisClient.eval`), preventing race conditions and capping wrong attempts at 5.
3. **Tokens:** Verified signups and logins issue a short-lived JWT access token (held in memory in `AuthContext`) and an HTTP-only `refreshToken` cookie stored on the user document for session restoration and rotation.
4. **Deduplicated refresh:** Concurrent `401` responses share one in-flight `refreshAccessToken()` promise (`client/src/services/authService.js`) so the client sends only a single refresh request at a time.
5. **Protected routes:** `/room/:roomCode` and `/dashboard/*` are gated by `ProtectedRoute`. Socket connections authenticate via `socketAuth.middleware.js` using the access token.

## Host & Room Lifecycle

- Creating a room generates a unique 12-character uppercase hexadecimal invite code and sets `hostId` to the creator's user ID.
- Hosts can view active rooms, copy codes, reopen rooms, or delete them from **`/dashboard`** (`HostedRoomsPage.jsx`) or directly inside the room header (**Delete room** button in `WatchRoomPage.jsx`).
- Deleting a room verifies ownership with `authenticateHost`, emits `room-ended` to connected participants, removes sockets from the room, and deletes the room document from MongoDB.

## Project Structure

```text
WatchParty/
├── docs/
│   ├── architecture.md
│   ├── synchronization.md
│   └── screenshots/
│       ├── landing-page.png
│       ├── account-dropdown.png
│       ├── dashboard-hosted-rooms.png
│       └── watch-room.png
├── client/
│   ├── index.html
│   ├── vite.config.js
│   └── src/
│       ├── main.jsx
│       ├── index.css
│       ├── app/
│       │   └── router.jsx
│       ├── context/
│       │   └── AuthContext.jsx
│       ├── hooks/
│       │   ├── useApi.js
│       │   ├── useRoomSocket.js
│       │   └── useChat.js
│       ├── lib/
│       │   └── socket.js
│       ├── services/
│       │   ├── api.js
│       │   ├── authService.js
│       │   └── roomService.js
│       ├── pages/
│       │   ├── LandingPage.jsx
│       │   ├── WatchRoomPage.jsx
│       │   ├── DashboardLayout.jsx
│       │   ├── HostedRoomsPage.jsx
│       │   └── Settings.jsx
│       └── components/
│           ├── Navbar.jsx
│           ├── HeroSection.jsx
│           ├── LandingDialogs.jsx
│           ├── FeatureBands.jsx
│           ├── FaqAndFooter.jsx
│           ├── EditorialIllustrations.jsx
│           ├── ProtectedRoute.jsx
│           ├── Video/
│           │   └── VideoPlayer.jsx
│           └── Chat/
│               ├── ChatBox.jsx
│               ├── ChatHeader.jsx
│               ├── MessageList.jsx
│               ├── MessageInput.jsx
│               ├── SenderMessage.jsx
│               ├── ReceiverMessage.jsx
│               └── SystemMessage.jsx
└── server/
    ├── package.json
    └── src/
        ├── server.js
        ├── app/
        │   └── app.js
        ├── config/
        │   ├── config.js
        │   ├── db.config.js
        │   └── redis.config.js
        ├── controllers/
        │   └── room.controller.js
        ├── middlewares/
        │   ├── auth.middleware.js
        │   └── socketAuth.middleware.js
        ├── models/
        │   ├── user.model.js
        │   ├── room.model.js
        │   └── chatMessage.model.js
        ├── routes/
        │   ├── auth.routes.js
        │   └── room.routes.js
        ├── socket/
        │   └── socket.js
        └── utils/
            ├── auth.utils.js
            ├── email.utils.js
            ├── otp.utils.js
            └── redis.utils.js
```

> Looking for playback math and optimization details? See [Synchronization & Performance](synchronization.md).
