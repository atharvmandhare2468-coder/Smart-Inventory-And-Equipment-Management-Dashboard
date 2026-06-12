import axios from "axios";

const API_URL = "http://127.0.0.1:8000";

export const getMaintenance = async () => {
    const response = await axios.get(
        `${API_URL}/maintenance/`
    );

    return response.data;
};

export const createMaintenance = async (
    data
) => {
    const response = await axios.post(
        `${API_URL}/maintenance/`,
        data
    );

    return response.data;
};

export const updateMaintenance = async (
    id,
    data
) => {
    const response = await axios.put(
        `${API_URL}/maintenance/${id}`,
        data
    );

    return response.data;
};

export const deleteMaintenance = async (
    id
) => {
    const response = await axios.delete(
        `${API_URL}/maintenance/${id}`
    );

    return response.data;
};


export const importMaintenance = async (file) => {

    const formData =
        new FormData();

    formData.append(
        "file",
        file
    );

    const response =
        await axios.post(
            `${API_URL}/import/maintenance`,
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

export const exportMaintenance = async () => {

    const response =
        await axios.get(
            `${API_URL}/maintenance/export/excel`,
            {
                responseType: "blob"
            }
        );

    return response.data;
};