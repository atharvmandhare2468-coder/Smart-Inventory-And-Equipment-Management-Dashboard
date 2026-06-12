import axios from "axios";

const API_URL = "http://127.0.0.1:8000";

export const getInventory = async () => {
    const response = await axios.get(
        `${API_URL}/inventory/`
    );

    return response.data;
};

export const createInventory = async (data) => {
    const response = await axios.post(
        `${API_URL}/inventory/`,
        data
    );

    return response.data;
};

export const updateInventory = async (
    id,
    data
) => {
    const response = await axios.put(
        `${API_URL}/inventory/${id}`,
        data
    );

    return response.data;
};

export const deleteInventory = async (
    id
) => {
    const response = await axios.delete(
        `${API_URL}/inventory/${id}`
    );

    return response.data;
};


export const getInventorySummary =
    async () => {

        const response =
            await axios.get(
                `${API_URL}/inventory/dashboard/summary`
            );

        return response.data;
    };


export const getCategoryDistribution =
    async () => {

        const response =
            await axios.get(
                `${API_URL}/inventory/dashboard/category-distribution`
            );

        return response.data;
    };


export const importInventory = async (file) => {

    const formData =
        new FormData();

    formData.append(
        "file",
        file
    );

    const response =
        await axios.post(
            `${API_URL}/import/inventory`,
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