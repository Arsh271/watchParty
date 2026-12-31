# WatchParty 🎬

**WatchParty** is a real-time video-watching platform where users can
create private rooms, invite friends, watch videos together, and chat
while watching.

Built with React, Node.js, MongoDB, Redis, and Socket.IO, WatchParty
synchronizes video playback across participants to create a shared
viewing experience.

## Demo Screenshots

### Landing Page
![WatchParty Landing Page](docs/screenshots/landing-page.png)

### Account Menu
![WatchParty Account Dropdown](docs/screenshots/account-dropdown.png)

### Host Dashboard — My Hosted Rooms
![WatchParty Dashboard — My Hosted Rooms](docs/screenshots/dashboard-hosted-rooms.png)

### Watch Room
![WatchParty Watch Room](docs/screenshots/watch-room.png)


## Features

- **Real-Time Video Synchronization:** Synchronizes play, pause, and seek actions across participants using Socket.IO with elapsed-time compensation.
- **Host-Controlled Playback:** Only the room host can control video playback.
- **Private Watch Rooms:** Create and join rooms using unique 12-character invite codes.
- **Real-Time Communication:** Built-in room chat, live participant count, and join/leave notifications.
- **Room Management:** Dedicated dashboard to manage hosted rooms, copy invite codes, rejoin rooms, and delete rooms.
- **JWT Authentication & Email Verification:** Secure authentication with email OTP verification, Redis-backed OTP storage, and automatic session restoration.
- **Responsive Interface:** Clean watch-room experience with synchronized video, playback controls, and chat, optimized for desktop and mobile.

## Tech Stack

| Category | Technologies |
| --- | --- |
| Frontend | React 19, Vite 8, Tailwind CSS 4, React Router 7 |
| Real-Time | Socket.IO 4 |
| HTTP & UI Feedback | Axios, React Toastify |
| Backend | Node.js, Express 5 |
| Database & Cache | MongoDB (Mongoose), Redis (`ioredis`) |
| Auth & Email | JWT, bcryptjs, Nodemailer |

## Documentation

Detailed technical docs live in `docs/`:

-   **[Architecture](docs/architecture.md)** — system overview, auth/OTP flow, room lifecycle, and project structure.
-   **[Synchronization & Performance](docs/synchronization.md)** — sync sequence, timestamp/drift formulas, worked examples, and performance optimizations.

## Getting Started

### Prerequisites

-   Node.js (v18 or later recommended)
-   npm
-   MongoDB (local installation or MongoDB Atlas)
-   Redis (local installation or managed Redis instance)
-   SMTP credentials (e.g., Gmail App Password) for verification OTP emails

### 1. Clone the repository

```bash
git clone https://github.com/Arsh271/WatchParty.git
cd WatchParty
```

### 2. Configure environment variables

Create a `.env` file inside `server/`:

```env
PORT=3000
NODE_ENV=development
CLIENT_URL=http://localhost:5173

MONGO_URI=mongodb://localhost:27017/watchparty
REDIS_URL=redis://localhost:6379

Access_Token_Secret=your_access_token_secret
Refresh_Token_Secret=your_refresh_token_secret

EMAIL_USER=your_email@example.com
EMAIL_PASS=your_email_app_password
```

Use strong, unique secrets and never commit your `.env` file.

### 3. Install and start the backend

```bash
cd server
npm install
npm run dev
```

The backend runs on `http://localhost:3000`.

### 4. Install and start the frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

The frontend runs on `http://localhost:5173`. The Vite dev server
proxies `/api` and `/socket.io` requests to the backend.

### Available Client Scripts

```bash
npm run dev      # Start development server
npm run lint     # Run ESLint
npm run build    # Build production bundle
npm run preview  # Preview production build
```

## Future Improvements

-   Build out the **Overview**, **Profile** (account info, security,
    danger zone), **Settings**, and **Watch History** dashboard pages.
-   Handle the `room-ended` socket event on the client to notify and
    redirect participants automatically when the host deletes a room.
-   Persist and load room chat message history.
-   Improved handling of network interruptions and reconnections.

## Author

**Arsh** — GitHub: [@Arsh271](https://github.com/Arsh271)

------------------------------------------------------------------------

If you find this project interesting, consider giving it a ⭐ on GitHub!
