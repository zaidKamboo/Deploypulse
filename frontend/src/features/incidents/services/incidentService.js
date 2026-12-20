import api from "../../../lib/axios";

/**
 * Fetch incidents with pagination and filters.
 *
 * Supported filters:
 * - page
 * - limit
 * - status: open | investigating | resolved
 * - severity: low | medium | high | critical
 */
export const getIncidents = async ({
    page = 1,
    limit = 10,
    status,
    severity,
} = {}) => {
    const params = {
        page,
        limit,
    };

    if (status && status !== "all") {
        params.status = status;
    }

    if (severity && severity !== "all") {
        params.severity = severity;
    }

    const { data } = await api.get("/incidents", {
        params,
    });

    return data;
};

/**
 * Create a new incident.
 *
 * Required:
 * - project
 * - title
 * - description
 *
 * Optional:
 * - severity
 */
export const createIncident = async (incidentData) => {
    const { data } = await api.post(
        "/incidents",
        incidentData
    );

    return data;
};

/**
 * Update an existing incident.
 *
 * Allowed fields:
 * - title
 * - description
 * - severity
 * - status
 */
export const updateIncident = async ({ id, updates }) => {
    const { data } = await api.patch(
        `/incidents/${id}`,
        updates
    );

    return data;
};