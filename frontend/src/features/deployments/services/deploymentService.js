import api from "../../../lib/axios";

// Fetch deployments with pagination and filters
export const getDeployments = async ({
    page = 1,
    limit = 10,
    status,
    environment,
} = {}) => {
    const params = {
        page,
        limit,
    };

    if (status && status !== "all") {
        params.status = status;
    }

    if (environment && environment !== "all") {
        params.environment = environment;
    }

    const { data } = await api.get("/deployments", { params });

    return data;
};

// Create deployment
export const createDeployment = async (deploymentData) => {
    const { data } = await api.post("/deployments", deploymentData);

    return data;
};

// Update deployment status or notes
export const updateDeployment = async ({ id, updates }) => {
    const { data } = await api.patch(`/deployments/${id}`, updates);

    return data;
};