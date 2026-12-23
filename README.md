# WatchParty 🎬

**WatchParty** is a real-time video-watching platform where users can
create private rooms, invite friends, watch videos together, and chat
while watching.

Built with React, Node.js, MongoDB, and Socket.IO, WatchParty
synchronizes video playback across participants to create a shared
viewing experience.

## Features

-   **Real-Time Video Synchronization:** Synchronizes play, pause, and
    seek actions across all participants using Socket.IO.
-   **Host-Controlled Playback:** Only the room host can control video
    playback.
-   **Private Watch Rooms:** Create rooms with unique 12-character
    uppercase hexadecimal invite codes.
-   **Live Room Chat:** Send and receive messages in real time.
-   **Live Participant Count:** See how many participants are currently
    connected to a room.
-   **Join/Leave Notifications:** Receive notifications when
    participants enter or leave a room.
-   **Room Code Sharing:** Copy the room invite code directly from the
    Watch Room interface.
-   **JWT Authentication:** Registration, login, logout, and session
    restoration with access tokens and HTTP-only refresh token cookies.
-   **Protected Routes:** Restricts access to watch rooms to
    authenticated users.

## Tech Stack

  Category                  Technologies
  ------------------------- --------------------
  Frontend                  React 19, Vite 8
  Styling                   Tailwind CSS 4
  Routing                   React Router 7
  HTTP Client               Axios
  Real-Time Communication   Socket.IO 4
  Backend                   Node.js, Express 5
  Database                  MongoDB, Mongoose
  Authentication            JWT, bcryptjs
  Notifications             React Toastify

## Architecture

WatchParty follows a client-server architecture.

-   **Client:** Provides the user interface, video player, chat, and
    authentication flow.
-   **REST API:** Handles authentication and room management.
-   **Socket.IO:** Handles real-time communication, participant
    presence, chat, and playback synchronization.
-   **MongoDB:** Stores user accounts, room information, and playback
    state.

### How Video Synchronization Works

1.  A user creates a room and becomes its host.
2.  Other users join using the room invite code.
3.  The server sends the current room and playback state to each joining
    participant.
4.  When the host plays, pauses, or seeks, the client emits a
    `playback-action` event.
5.  The server validates the host and updates the room's playback state.
6.  The server broadcasts `playback-update` to the other participants.
7.  Their video players reconcile their playback position using the
    updated state and elapsed-time compensation.

## Project Structure

```text
WatchParty/
├── client/
│   ├── index.html
│   ├── vite.config.js                  
│   └── src/
│       ├── main.jsx                    
│       ├── index.css                  
│       ├── app/
│       │   └── router.jsx
│       │                 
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
│       │   └── WatchRoomPage.jsx       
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
        │   └── db.config.js            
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
        ├── controllers/
        │   └── room.controller.js
        ├── socket/
        │   └── socket.js               
        └── utils/
            └── auth.utils.js           
```


## Getting Started

### Prerequisites

-   Node.js (v18 or later recommended)
-   npm
-   MongoDB (local installation or MongoDB Atlas)

### 1. Clone the repository

``` bash
git clone https://github.com/Arsh271/WatchParty.git
cd WatchParty
```

### 2. Configure environment variables

Create a `.env` file inside the `server/` directory:

``` env
PORT=3000
MONGO_URI=mongodb://localhost:27017/watchparty

Access_Token_Secret=your_access_token_secret
Refresh_Token_Secret=your_refresh_token_secret
```

Use strong, unique secrets and never commit your `.env` file.

### 3. Install and start the backend

``` bash
cd server
npm install
npm run dev
```

The backend runs on `http://localhost:3000`.

### 4. Install and start the frontend

Open another terminal:

``` bash
cd client
npm install
npm run dev
```

The frontend runs on `http://localhost:5173`.

The Vite development server proxies `/api` and `/socket.io` requests to
the backend.

### Available Client Scripts

``` bash
npm run dev      # Start development server
npm run lint     # Run ESLint
npm run build    # Build production bundle
npm run preview  # Preview production build
```

## Future Improvements

-   Email OTP verification during registration.
-   Further improvements to authentication and session security.
-   Improved handling of network interruptions and reconnections.
-   Enhanced room management and user experience.

## Author

**Arsh**

-   GitHub: [@Arsh271](https://github.com/Arsh271)

------------------------------------------------------------------------

If you find this project interesting, consider giving it a ⭐ on GitHub!
