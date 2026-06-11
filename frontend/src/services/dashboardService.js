import axios from "axios";

const API_URL =
    "http://127.0.0.1:8000/dashboard";

export const getDashboardSummary =
    async () => {

        const response =
            await axios.get(
                `${API_URL}/summary`
            );

        return response.data;
    };

export const getEquipmentStatus =
    async () => {

        const response =
            await axios.get(
                `${API_URL}/equipment-status`
            );

        return response.data;
    };

export const getBreakdownCauses =
    async () => {

        const response =
            await axios.get(
                `${API_URL}/breakdown-causes`
            );

        return response.data;
    };

export const getDowntimeTrend =
    async () => {

        const response =
            await axios.get(
                `${API_URL}/downtime-trend`
            );

        return response.data;
    };