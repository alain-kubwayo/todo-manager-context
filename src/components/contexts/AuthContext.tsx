import { createContext, useContext, useEffect, useState } from "react";
import api from "../../api/axios";

const AuthContext = createContext(null);

export const AuthContextProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);


    useEffect(() => {
        const restoreSession = async () => {
            try {
                const response = await api.get("/auth/me");
                console.log("context api: ", response.data.user);
                setUser(response.data.user);
            } catch {
                setUser(null);
            } finally {
                setIsLoading(false);
            }
        }

        restoreSession();
    }, []);

    const login = async (credentials) => {
        const response = await api.post("/auth/login", credentials);
        setUser(response.data.data.user);
        return response.data.data.user;
    }

    const logout = async () => {
        try {
            await api.post("/auth/logout");
        } catch (err) {
            console.log(err)
        } finally {
            setUser(null);
        }
    }

    const value = {
        user,
        isAuth: !!user,
        isLoading,
        login,
        logout
    }

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
    const ctx = useContext(AuthContext);

    if(!ctx) throw new Error("useAuth must be used inside <AuthContextProvider>");
    return ctx;
}
