import { createContext, useContext, useState, useEffect, useRef, useCallback } from "react";
import { toast } from "react-toastify";

interface AuthContextType {
    token: string | null;
    isLoggedIn: boolean;
    login: (token: string) => void;
    logout: (reason?: "expired" | "manual") => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

// Decode a JWT and return its payload (no verification — just parsing)
const decodeToken = (token: string): { exp?: number } | null => {
    try {
        const payload = token.split(".")[1];
        if (!payload) return null;
        // Convert base64url to base64
        const base64 = payload.replace(/-/g, "+").replace(/_/g, "/");
        return JSON.parse(atob(base64));
    } catch (e) {
        console.error("Token decode failed:", e);
        return null;
    }
};

// Returns ms until the token expires, or null if it's already expired / invalid
const getMsUntilExpiry = (token: string): number | null => {
    const decoded = decodeToken(token);
    if (!decoded?.exp) return null;
    const msLeft = decoded.exp * 1000 - Date.now();
    return msLeft > 0 ? msLeft : null;
};

const getValidStoredToken = (): string | null => {
    const t = localStorage.getItem("token");
    if (!t || t === "null" || t === "undefined") return null;
    // Reject already-expired tokens on initial load
    if (getMsUntilExpiry(t) === null) {
        localStorage.removeItem("token");
        return null;
    }
    return t;
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [token, setToken] = useState<string | null>(getValidStoredToken);
    const expiryTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const clearExpiryTimer = () => {
        if (expiryTimerRef.current) {
            clearTimeout(expiryTimerRef.current);
            expiryTimerRef.current = null;
        }
    };

    const logout = useCallback((reason: "expired" | "manual" = "manual") => {
        const wasLoggedIn = !!localStorage.getItem("token");
        clearExpiryTimer();
        localStorage.removeItem("token");
        setToken(null);
        
        // Only show expiry message if the user WAS logged in and it's an expiry event
        if (reason === "expired" && wasLoggedIn) {
            toast.warn("Your session has expired. Please sign in again.", {
                toastId: "session-expired", // prevent duplicate toasts
            });
        }
    }, []);

    const scheduleExpiryLogout = useCallback((tokenStr: string) => {
        clearExpiryTimer();
        const msLeft = getMsUntilExpiry(tokenStr);
        if (msLeft === null) {
            logout("expired");
            return;
        }
        // Auto-logout when the token expires
        expiryTimerRef.current = setTimeout(() => {
            logout("expired");
        }, msLeft);
    }, [logout]);

    const login = (newToken: string) => {
        localStorage.setItem("token", newToken);
        setToken(newToken);
        scheduleExpiryLogout(newToken);
    };

    // On mount: if a valid token exists, schedule its expiry check
    useEffect(() => {
        if (token) {
            scheduleExpiryLogout(token);
        } else {
            clearExpiryTimer();
        }
        return () => clearExpiryTimer();
    }, [token, scheduleExpiryLogout]);

    return (
        <AuthContext.Provider value={{ token, isLoggedIn: !!token, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
    return ctx;
}
