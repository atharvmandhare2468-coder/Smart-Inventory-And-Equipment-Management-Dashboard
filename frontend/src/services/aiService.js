import axios from "axios";

const API_URL = "http://127.0.0.1:8000";

export const getPredictions = async () => {
    const response = await axios.get(
        `${API_URL}/ai/predictions`
    );

    return response.data;
};


export const getEquipmentHistory =
    async (equipmentId) => {

        const response =
            await axios.get(
                `${API_URL}/ai/equipment-history/${equipmentId}`
            );

        return response.data;
    };


export const getShapExplanation =
async (equipmentId) => {

    const response =
        await axios.get(
            `${API_URL}/ai/shap/${equipmentId}`
        );

    return response.data;
};


export const getAnomalies =
async () => {

    const response =
        await axios.get(
            `${API_URL}/ai/anomalies`
        );

    return response.data;
};

export const getRUL = async () => {

    const response =
        await axios.get(
            `${API_URL}/ai/rul`
        );

    return response.data;
};