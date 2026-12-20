import api from "../../../lib/axios";

const dashboardService = {
    // Dashboard overview statistics
    getDashboard: async () => {
        const { data } = await api.get("/dashboard/stats");
        return data;
    },

    // Paginated deployments
    getDashboardDeployments: async (params = {}) => {
        const { data } = await api.get("/deployments", {
            params: {
                page: params.page || 1,
                limit: params.limit || 5,
                status: params.status || undefined,
                environment: params.environment || undefined,
            },
        });

        return data;
    },

    // Paginated incidents
    getDashboardIncidents: async (params = {}) => {
        const { data } = await api.get("/incidents", {
            params: {
                page: params.page || 1,
                limit: params.limit || 5,
                status: params.status || undefined,
                severity: params.severity || undefined,
            },
        });

        return data;
    },

    // Paginated activity logs
    getDashboardActivities: async (params = {}) => {
        const { data } = await api.get("/activity", {
            params: {
                page: params.page || 1,
                limit: params.limit || 10,
                project: params.project || undefined,
                action: params.action || undefined,
                startDate: params.startDate || undefined,
                endDate: params.endDate || undefined,
            },
        });

        return data;
    },
};

export default dashboardService;