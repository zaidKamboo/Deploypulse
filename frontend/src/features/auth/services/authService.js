
import api from "../../../lib/axios";

export const registerUser = async (userData) => {
    const { data } = await api.post("/auth/register", userData);
    return data;
};

export const loginUser = async (credentials) => {
    const { data } = await api.post("/auth/login", credentials);
    return data;
};

export const getProfile = async () => {
    const { data } = await api.get("/auth/profile");
    return data;
};

// Update logged-in user's name and email
export const updateProfile = async (userData) => {
    const { data } = await api.patch("/auth/profile", userData);
    return data;
};
