import { apiClient } from "@/lib/axios/axios";

export const serviceService = {
    createService: async (body: any) => {
        try {
            const response = await apiClient.post("service/", body)

            return response
        } catch (error) {
            throw error
        }
    },
    getServices: async (params?: any) => {
        try {
        const response = await apiClient.get("service/", { params });
        return response;
        } catch (error) {
        throw error;
        }
    },
    getServiceCount: async () => {
        try {
            const response = await apiClient.get("service/total/");
            return response;
        } catch (error) {
            throw error;
        }
    },
    patchService: async (uuid: string, data: any) => {
        try {
        const response = await apiClient.patch(`service/${uuid}/`, data);
        return response;
        } catch (error) {
        throw error;
        }
    },
};
