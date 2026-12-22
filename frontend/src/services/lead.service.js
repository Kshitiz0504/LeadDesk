import api from "./api.js";

export const submitEnquiry = async (data) => {
    const response = await api.post(
        "/leads",
        data
    );

    return response.data;
};