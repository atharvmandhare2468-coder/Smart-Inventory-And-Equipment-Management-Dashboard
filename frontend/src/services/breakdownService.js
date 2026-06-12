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


export const importBreakdown = async (file) => {

    const formData = new FormData();

    formData.append("file", file);

    const response = await axios.post(
        `${API_URL}/import/breakdown`,
        formData,
        {
            headers: {
                "Content-Type":
                    "multipart/form-data"
            }
        }
    );

    return response.data;
};

export const exportBreakdown = async () => {

    const response = await axios.get(
        `${API_URL}/breakdown/export/excel`,
        {
            responseType: "blob"
        }
    );

    return response.data;
};