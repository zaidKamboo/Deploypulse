import { useQuery } from "@tanstack/react-query";
import dashboardService from "../services/dashboardService";

// Dashboard query keys
export const dashboardKeys = {
    all: ["dashboard"],

    stats: () => [...dashboardKeys.all, "stats"],

    deployments: (params) => [
        ...dashboardKeys.all,
        "deployments",
        params,
    ],

    incidents: (params) => [
        ...dashboardKeys.all,
        "incidents",
        params,
    ],

    activities: (params) => [
        ...dashboardKeys.all,
        "activities",
        params,
    ],
};

// Dashboard overview statistics
export const useDashboard = () => {
    return useQuery({
        queryKey: dashboardKeys.stats(),
        queryFn: dashboardService.getDashboard,
        staleTime: 60 * 1000,
    });
};

// Paginated dashboard deployments
export const useDashboardDeployments = (params = {}) => {
    const queryParams = {
        page: params.page ?? 1,
        limit: params.limit ?? 5,
        status: params.status || "",
        environment: params.environment || "",
    };

    return useQuery({
        queryKey: dashboardKeys.deployments(queryParams),

        queryFn: () =>
            dashboardService.getDashboardDeployments(queryParams),

        placeholderData: (previousData) => previousData,

        staleTime: 30 * 1000,
    });
};

// Paginated dashboard incidents
export const useDashboardIncidents = (params = {}) => {
    const queryParams = {
        page: params.page ?? 1,
        limit: params.limit ?? 5,
        status: params.status || "",
        severity: params.severity || "",
    };

    return useQuery({
        queryKey: dashboardKeys.incidents(queryParams),

        queryFn: () =>
            dashboardService.getDashboardIncidents(queryParams),

        placeholderData: (previousData) => previousData,

        staleTime: 30 * 1000,
    });
};

// Paginated dashboard activities
export const useDashboardActivities = (params = {}) => {
    const queryParams = {
        page: params.page ?? 1,
        limit: params.limit ?? 10,
        project: params.project || "",
        action: params.action || "",
        startDate: params.startDate || "",
        endDate: params.endDate || "",
    };

    return useQuery({
        queryKey: dashboardKeys.activities(queryParams),

        queryFn: () =>
            dashboardService.getDashboardActivities(queryParams),

        placeholderData: (previousData) => previousData,

        staleTime: 30 * 1000,
    });
};