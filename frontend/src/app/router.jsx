import { lazy, Suspense } from "react";
import { createBrowserRouter, Navigate } from "react-router-dom";

import ProtectedRoute from "../routes/ProtectedRoute";
import PublicRoute from "../routes/PublicRoute";

const Login = lazy(() => import("../features/auth/pages/Login"));
const Register = lazy(() => import("../features/auth/pages/Register"));

const DashboardLayout = lazy(
    () => import("../components/layout/DashboardLayout")
);

const Dashboard = lazy(
    () => import("../features/dashboard/pages/Dashboard")
);

const Projects = lazy(
    () => import("../features/projects/pages/Projects")
);

const Deployments = lazy(
    () => import("../features/deployments/pages/Deployments")
);

const Incidents = lazy(
    () => import("../features/incidents/pages/Incidents")
);

const ActivityLogs = lazy(
    () => import("../features/activity/pages/ActivityLogs")
);

const Analytics = lazy(
    () => import("../features/analytics/pages/Analytics")
);

const Account = lazy(
    () => import("../features/account/pages/Account")
);

const NotFound = lazy(
    () => import("../pages/NotFound")
);

const PageLoader = () => (
    <div className="flex min-h-screen items-center justify-center bg-[#09090b]">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-zinc-700 border-t-emerald-400" />
    </div>
);

const withSuspense = (Component) => (
    <Suspense fallback={<PageLoader />}>
        <Component />
    </Suspense>
);

const router = createBrowserRouter([
    // Public Routes
    {
        element: <PublicRoute />,
        children: [
            {
                path: "/login",
                element: withSuspense(Login),
            },
            {
                path: "/register",
                element: withSuspense(Register),
            },
        ],
    },

    // Protected Routes
    {
        element: <ProtectedRoute />,
        children: [
            {
                element: withSuspense(DashboardLayout),
                children: [
                    {
                        path: "/dashboard",
                        element: withSuspense(Dashboard),
                    },
                    {
                        path: "/analytics",
                        element: withSuspense(Analytics),
                    },
                    {
                        path: "/projects",
                        element: withSuspense(Projects),
                    },
                    {
                        path: "/deployments",
                        element: withSuspense(Deployments),
                    },
                    {
                        path: "/incidents",
                        element: withSuspense(Incidents),
                    },
                    {
                        path: "/activity",
                        element: withSuspense(ActivityLogs),
                    },
                    {
                        path: "/account",
                        element: withSuspense(Account),
                    },
                ],
            },
        ],
    },

    // Default Route
    {
        path: "/",
        element: <Navigate to="/dashboard" replace />,
    },

    // 404 - Not Found
    {
        path: "*",
        element: withSuspense(NotFound),
    },
]);

export default router;