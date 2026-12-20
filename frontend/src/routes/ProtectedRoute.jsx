import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = () => {
    const { isAuthenticated, loading } = useAuth();
    const location = useLocation();

    if (loading)
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#09090b]">
                <div className="h-8 w-8 animate-spin rounded-full border-2 border-zinc-700 border-t-emerald-400" />
            </div>
        );


    if (!isAuthenticated)
        return <Navigate to="/login" replace state={{ from: location }} />;


    return <Outlet />;
};

export default ProtectedRoute;