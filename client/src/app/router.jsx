import { createBrowserRouter } from "react-router";
import { LandingPage } from '../pages/LandingPage.jsx'
import { WatchRoomPage}  from '../pages/WatchRoomPage.jsx'
import {ProtectedRoute} from "../components/ProtectedRoute.jsx"

export const router = createBrowserRouter([
    {
        path: "/",
        element:<LandingPage />
    },
    {
        path: "/room/:roomCode",
        element: <ProtectedRoute />,
        children: [{
            index: true,
            element: <WatchRoomPage />
        }]
    }
])