import { Routes, Route, Navigate } from "react-router-dom";
import { lazy, Suspense, useEffect } from "react";
import Layout from "./components/layout";
import LoadingSpinner from "./components/loading-spinner";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from "axios";
import { useAuth } from "./context/AuthContext";

// Lazy loading pages
const Home = lazy(() => import("./pages/home"));
const GeneratePage = lazy(() => import("./pages/generate"));
const ResultPage = lazy(() => import("./pages/result"));
const ReadmesPage = lazy(() => import("./pages/readmes"));
const Login = lazy(() => import("./pages/login"));
const Signup = lazy(() => import("./pages/signup"));
const NotFound = lazy(() => import("./pages/not-found"));

// Protected Route Component
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
    const { isLoggedIn } = useAuth();
    if (!isLoggedIn) return <Navigate to="/login" replace />;
    return <>{children}</>;
};

// Redirect to home if already logged in
const PublicRoute = ({ children }: { children: React.ReactNode }) => {
    const { isLoggedIn } = useAuth();
    if (isLoggedIn) return <Navigate to="/" replace />;
    return <>{children}</>;
};

export default function App() {
    const { logout } = useAuth();

    useEffect(() => {
        // Global axios interceptor: auto-logout on 401/403
        const interceptor = axios.interceptors.response.use(
            (response) => response,
            (error) => {
                const isAuthRoute = error.config?.url?.includes("/api/auth/");
                if (!isAuthRoute && error.response && (error.response.status === 401 || error.response.status === 403)) {
                    logout("expired");
                }
                return Promise.reject(error);
            }
        );
        return () => axios.interceptors.response.eject(interceptor);
    }, [logout]);

    return (
        <>
            <Suspense fallback={<LoadingSpinner />}>
                <Routes>
                    <Route element={<Layout />}>
                        <Route path="/" element={<Home />} />
                        <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
                        <Route path="/signup" element={<PublicRoute><Signup /></PublicRoute>} />

                        <Route
                            path="/generate"
                            element={
                                <ProtectedRoute>
                                    <GeneratePage />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="/readmes"
                            element={
                                <ProtectedRoute>
                                    <ReadmesPage />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="/result"
                            element={
                                <ProtectedRoute>
                                    <ResultPage />
                                </ProtectedRoute>
                            }
                        />
                        <Route path="*" element={<NotFound />} />
                    </Route>
                </Routes>
            </Suspense>
            <ToastContainer
                position="top-right"
                autoClose={4000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="dark"
            />
        </>
    );
}
