import { createBrowserRouter } from "react-router";
import { LandingPage } from '../pages/LandingPage.jsx'
import { WatchRoomPage } from '../pages/WatchRoomPage.jsx'
import { DashboardLayout } from '../pages/DashboardLayout.jsx'
import { HostedRoomsPage } from '../pages/HostedRoomsPage.jsx'
import { Settings } from '../pages/Settings.jsx'
import { ProtectedRoute } from "../components/ProtectedRoute.jsx"

export const router = createBrowserRouter([
    {
        path: "/",
        element: <LandingPage />
    },
    {
        path: "/room/:roomCode",
        element: <ProtectedRoute />,
        children: [{
            index: true,
            element: <WatchRoomPage />
        }]
    },
    {
        path: "/dashboard",
        element: <ProtectedRoute />,
        children: [{
            element: <DashboardLayout />,
            children: [
                {
                    index: true,
                    element: <HostedRoomsPage />
                },
                {
                    path: "overview",
                    element: (
                        <Settings
                            title="Overview"
                            description="Your WatchParty summary and activity will appear here."
                        />
                    )
                },
                {
                    path: "profile",
                    element: (
                        <Settings
                            title="Profile"
                            description="Manage your account details, security, and preferences."
                        />
                    )
                },
                {
                    path: "settings",
                    element: (
                        <Settings
                            title="Settings"
                            description="Configure playback, notifications, and room defaults."
                        />
                    )
                }
            ]
        }]
    }
])