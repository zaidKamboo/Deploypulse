import api from "../../../lib/axios";

const ANALYTICS_URL = "/analytics";

/**
 * Common query parameters for analytics APIs.
 *
 * Supported:
 * range: 7d | 30d | 90d
 * OR
 * startDate: YYYY-MM-DD
 * endDate: YYYY-MM-DD
 */
const buildParams = (filters = {}) => {
    const { range = "30d", startDate, endDate } = filters;

    if (startDate && endDate) {
        return { startDate, endDate };
    }

    return { range };
};

/**
 * Extract consistent API response data.
 */
const extractData = (response) => {
    return response.data?.data;
};

/**
 * 1. Analytics Overview
 */
export const getAnalyticsOverview = async (filters) => {
    const response = await api.get(`${ANALYTICS_URL}/overview`, {
        params: buildParams(filters),
    });

    return extractData(response);
};

/**
 * 2. Deployment Trends
 */
export const getDeploymentTrends = async (filters) => {
    const response = await api.get(`${ANALYTICS_URL}/deployments`, {
        params: buildParams(filters),
    });

    return extractData(response);
};

/**
 * 3. Environment Analytics
 */
export const getEnvironmentAnalytics = async (filters) => {
    const response = await api.get(`${ANALYTICS_URL}/environments`, {
        params: buildParams(filters),
    });

    return extractData(response);
};

/**
 * 4. Incident Analytics
 */
export const getIncidentAnalytics = async (filters) => {
    const response = await api.get(`${ANALYTICS_URL}/incidents`, {
        params: buildParams(filters),
    });

    return extractData(response);
};

/**
 * 5. Project Performance
 */
export const getProjectPerformance = async (filters) => {
    const response = await api.get(`${ANALYTICS_URL}/projects`, {
        params: buildParams(filters),
    });

    return extractData(response);
};

/**
 * 6. Recent Failed Deployments
 */
export const getRecentFailures = async (filters) => {
    const response = await api.get(`${ANALYTICS_URL}/failures`, {
        params: buildParams(filters),
    });

    return {
        count: response.data?.count || 0,
        failures: extractData(response) || [],
    };
};

/**
 * Fetch all analytics data in parallel.
 */
export const getAnalyticsData = async (filters = {}) => {
    const [
        overview,
        deploymentTrends,
        environmentStats,
        incidentStats,
        projectPerformance,
        recentFailures,
    ] = await Promise.all([
        getAnalyticsOverview(filters),
        getDeploymentTrends(filters),
        getEnvironmentAnalytics(filters),
        getIncidentAnalytics(filters),
        getProjectPerformance(filters),
        getRecentFailures(filters),
    ]);

    return {
        overview,
        deploymentTrends,
        environmentStats,
        incidentStats,
        projectPerformance,
        recentFailures,
    };
};