import { useState, createContext, useContext, Children } from "react";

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

    return (

        <AuthContext.Provider value={{user, setUser, accessToken, setAccessToken}}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthProvider;