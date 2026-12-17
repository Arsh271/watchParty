import {Navigate, Outlet, useLocation} from "react-router"

import { useAuthContext } from "../context/AuthContext.jsx"

export const ProtectedRoute = () => {
    const {user, isAuthLoading} = useAuthContext();

    if(isAuthLoading){
        return <div>Checking authentication...</div>
    }

    if(!user){
        return (
            <Navigate 
            to="/"
            replace

            />
        )
    }

    return <Outlet />
}