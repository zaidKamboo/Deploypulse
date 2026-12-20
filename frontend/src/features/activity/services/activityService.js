import api from "../../../lib/axios";

export const getActivities = async ({
    page = 1,
    limit = 10,
    project,
    action,
    startDate,
    endDate,
} = {}) => {
    const params = { page, limit };

    if (project && project !== "all") params.project = project;
    if (action && action !== "all") params.action = action.trim();
    if (startDate) params.startDate = startDate;
    if (endDate) params.endDate = endDate;

    const { data } = await api.get("/activity", { params });
    return data;
};

export const getActivityStats = async () => {
    const { data } = await api.get("/activity/stats");
    return data.stats;
};