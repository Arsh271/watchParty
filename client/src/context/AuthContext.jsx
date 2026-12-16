import { useEffect, useState, createContext, useContext } from "react";
import { getCurrentUser, refreshAccessToken } from "../services/authService.js";

const AuthContext = createContext();

export const useAuthContext = () => {
    
    const context = useContext(AuthContext);

    if(!context){
        throw new Error("useAuthContext must be used within an AuthProvider");
    }

    return context;
}


const AuthProvider = ({children}) => {
    const [accessToken, setAccessToken] = useState(null);
    const [user, setUser] = useState(null);
    const [isAuthLoading, setIsAuthLoading] = useState(true);
    const [authError, setAuthError] = useState("");

    useEffect(() => {
        let isActive = true;

        const restoreSession = async () => {
            try {
                const refreshResponse = await refreshAccessToken();
                if (!isActive) return;

                const token = refreshResponse.data?.data?.user?.accessToken;
                if (!token) {
                    throw new Error("Refresh response did not include an access token.");
                }

                const userResponse = await getCurrentUser(token);
                if (!isActive) return;

                const currentUser = userResponse.data?.data?.user;
                if (!currentUser) {
                    throw new Error("User response did not include user details.");
                }

                setAccessToken(token);
                setUser(currentUser);
            } catch (error) {
                if (isActive) {
                    setAccessToken(null);
                    setUser(null);

                    if (error.response?.status !== 401) {
                        setAuthError(
                            error.response?.data?.message ||
                            error.message ||
                            "Unable to verify your session."
                        );
                    }
                }
            } finally {
                if (isActive) {
                    setIsAuthLoading(false);
                }
            }
        };

        restoreSession();

        return () => {
            isActive = false;
        };
    }, []);

    return (

        <AuthContext.Provider value={{
            user,
            setUser,
            accessToken,
            setAccessToken,
            isAuthLoading,
            authError,
            setAuthError,
        }}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthProvider;