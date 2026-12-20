import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const PublicRoute = () => {
    const { isAuthenticated, loading } = useAuth();

    if (loading)
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#09090b]">
                <div className="h-8 w-8 animate-spin rounded-full border-2 border-zinc-700 border-t-emerald-400" />
            </div>
        );


    if (isAuthenticated)
        return <Navigate to="/dashboard" replace />;


    return <Outlet />;
};

export default PublicRoute;