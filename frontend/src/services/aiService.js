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