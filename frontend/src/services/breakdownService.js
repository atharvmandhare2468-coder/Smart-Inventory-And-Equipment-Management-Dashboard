import axios from "axios";

const API_URL = "http://127.0.0.1:8000";

export const getBreakdowns = async () => {
    const response = await axios.get(
        `${API_URL}/breakdown/`
    );

    return response.data;
};

export const createBreakdown = async (
    data
) => {
    const response = await axios.post(
        `${API_URL}/breakdown/`,
        data
    );

    return response.data;
};

export const updateBreakdown = async (
    id,
    data
) => {
    const response = await axios.put(
        `${API_URL}/breakdown/${id}`,
        data
    );

    return response.data;
};

export const deleteBreakdown = async (
    id
) => {
    const response = await axios.delete(
        `${API_URL}/breakdown/${id}`
    );

    return response.data;
};