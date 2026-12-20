import api from "../../../lib/axios";

export const getProjects = async ({ page = 1, limit = 10 }) => {
    const { data } = await api.get("/projects", {
        params: { page, limit },
    });

    return data;
};

export const createProject = async (projectData) => {
    const { data } = await api.post("/projects", projectData);
    return data;
};

export const updateProject = async ({ id, projectData }) => {
    const { data } = await api.put(`/projects/${id}`, projectData);
    return data;
};

export const deleteProject = async (id) => {
    const { data } = await api.delete(`/projects/${id}`);
    return data;
};