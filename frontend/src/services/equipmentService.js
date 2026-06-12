import axios from "axios";

const API_URL = "http://127.0.0.1:8000";

export const getEquipment = async () => {
    const response = await axios.get(
        `${API_URL}/equipment/`
    );

    return response.data;
};

export const createEquipment = async (
    data
) => {
    const response = await axios.post(
        `${API_URL}/equipment/`,
        data
    );

    return response.data;
};

export const updateEquipment = async (
    id,
    data
) => {
    const response = await axios.put(
        `${API_URL}/equipment/${id}`,
        data
    );

    return response.data;
};

export const deleteEquipment = async (
    id
) => {
    const response = await axios.delete(
        `${API_URL}/equipment/${id}`
    );

    return response.data;
};

export const getEquipmentSummary =
    async () => {

        const response =
            await axios.get(
                `${API_URL}/equipment/dashboard/summary`
            );

        return response.data;
    };

export const getEquipmentReliability =
    async () => {

        const response =
            await axios.get(
                `${API_URL}/equipment/dashboard/reliability`
            );

        return response.data;
    };


export const importEquipment = async (file) => {
    const formData = new FormData();

    formData.append("file", file);

    const response = await axios.post(
        `${API_URL}/import/equipment`,
        formData,
        {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        }
    );

    return response.data;
};



export const exportEquipment = async () => {

    const response = await axios.get(
        `${API_URL}/equipment/export/excel`,
        {
            responseType: "blob"
        }
    );

    return response.data;
};