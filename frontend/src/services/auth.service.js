import api from "./api.js";

export const loginAdmin = async (password) => {
    const response = await api.post(
        "/admin/login",
        { password }
    );

    return response.data;
};

export const logoutAdmin = async () => {
    const response = await api.post(
        "/admin/logout"
    );

    return response.data;
};

export const getAdminSession = async () => {
    const response = await api.get(
        "/admin/me"
    );

    return response.data;
};