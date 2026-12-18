import {createContext, useContext, useState } from "react";

export const AuthContext = createContext(null);

export const AuthContextProvider = ({ children }) => {
    const [user, setUser] = useState({
        name: "Helen",
        email: "helen@gmail.com"
    });

    const login = () => setUser({
        name: "Tom",
        email: "tom@gmail.com"
    });

    const logout = () => setUser(null);

    const value = {
        user,
        login,
        logout
    }

    return <AuthContext.Provider value={value}>{ children }</AuthContext.Provider>
}

export const useAuth = () => {
    const ctx = useContext(AuthContext);

    if(!ctx) throw new Error("useAuth must be used inside <AuthContextProvider>");
    return ctx;
}
