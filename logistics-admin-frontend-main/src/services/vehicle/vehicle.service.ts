import { apiClient } from "@/lib/axios/axios";

export const vehicleService = {
    createVehicle: async (body: any) => {
        try {
            const response = await apiClient.post("vehicle/", body)

            return response
        } catch (error) {
            throw error
        }
    },
    getVehicles: async (params?: any) => {
        try {
        const response = await apiClient.get("vehicle/", { params });
        return response;
        } catch (error) {
        throw error;
        }
    },
    patchVehicle: async (uuid: string, data: any) => {
        try {
        const response = await apiClient.patch(`vehicle/${uuid}/`, data);
        return response;
        } catch (error) {
        throw error;
        }
    },
    getVehicleCount: async () => {
        try {
            const response = await apiClient.get("vehicle/total/");
            return response;
        } catch (error) {
            throw error;
        }
    }
};
