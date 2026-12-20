
import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
} from "react";

import {
    loginUser as loginAPI,
    registerUser as registerAPI,
    getProfile,
    updateProfile as updateProfileAPI,
} from "../features/auth/services/authService";

import queryClient from "../lib/queryClient";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Save authentication session
    const saveSession = useCallback((data) => {
        localStorage.setItem("accessToken", data.token);
        setUser(data.user);
    }, []);

    // Login
    const login = useCallback(async (credentials) => {
        const data = await loginAPI(credentials);
        saveSession(data);
        return data;
    }, [saveSession]);

    // Register
    const register = useCallback(async (userData) => {
        const data = await registerAPI(userData);
        saveSession(data);
        return data;
    }, [saveSession]);

    // Update profile
    const updateProfile = useCallback(async (userData) => {
        const data = await updateProfileAPI(userData);

        if (data.user) {
            setUser(data.user);
        }

        return data;
    }, []);

    // Logout
    const logout = useCallback(() => {
        localStorage.removeItem("accessToken");
        setUser(null);
        queryClient.clear();
    }, []);

    // Restore session
    useEffect(() => {
        let active = true;

        const restoreSession = async () => {
            const token = localStorage.getItem("accessToken");

            if (!token) {
                setLoading(false);
                return;
            }

            try {
                const data = await getProfile();

                if (active) {
                    setUser(data.user);
                }
            } catch {
                if (active) {
                    localStorage.removeItem("accessToken");
                    setUser(null);
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        };

        restoreSession();

        return () => {
            active = false;
        };
    }, []);

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                isAuthenticated: Boolean(user),
                login,
                register,
                updateProfile,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used within AuthProvider");
    }

    return context;
};
