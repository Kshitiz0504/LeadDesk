import { useState, useEffect, useCallback, } from "react";

import { AuthContext } from "./authContext.js";

import {
    loginAdmin,
    logoutAdmin,
    getAdminSession,
} from "../services/auth.service.js";

export default function AuthProvider({ children }) {
    const [authenticated, setAuthenticated] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let active = true;

        const checkSession = async () => {
            try {
                const data = await getAdminSession();

                if (active) {
                    setAuthenticated(
                        data.authenticated === true
                    );
                }
            } catch {
                if (active) {
                    setAuthenticated(false);
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        };

        checkSession();

        return () => {
            active = false;
        };
    }, []);

    const login = async (password) => {
        await loginAdmin(password);

        const session = await getAdminSession();

        if (!session.authenticated) {
            throw new Error("Session verification failed");
        }

        setAuthenticated(true);
    };

    const logout = async () => {
        try {
            await logoutAdmin();
            setAuthenticated(false);
        } catch (error) {
            if (error.response?.status === 401) {
                setAuthenticated(false);
                return;
            }

            throw error;
        }
    };

    const expireSession = useCallback(() => {
    setAuthenticated(false);
    }, []);

    return (
        <AuthContext.Provider
            value={{
                authenticated,
                loading,
                login,
                logout,
                expireSession,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}