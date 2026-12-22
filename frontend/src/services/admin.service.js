import api from "./api.js";

export const getLeads = async (params = {}) => {
    const response = await api.get(
        "/admin/leads",
        { params }
    );

    return response.data;
};

export const updateLeadStatus = async (
    id,
    status
) => {
    const response = await api.patch(
        `/admin/leads/${id}/status`,
        { status }
    );

    return response.data;
};

export const exportLeads = async (params = {}) => {
    const response = await api.get(
        "/admin/leads/export",
        {
            params,
            responseType: "blob",
        }
    );

    return response.data;
};