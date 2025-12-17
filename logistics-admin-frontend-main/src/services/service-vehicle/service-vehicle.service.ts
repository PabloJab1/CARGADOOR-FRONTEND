import { apiClient } from "@/lib/axios/axios";

export const serviceVehicleService = {
    getServiceVehicleCount: async () => {
        try {
            const response = await apiClient.get("service-vehicle/total/");
            return response;
        } catch (error) {
            throw error;
        }
    },
    getAll: async () => {
        try {
            const response = await apiClient.get("service-vehicle/");
            return response;
        } catch (error) {
            throw error;
        }        
    },
    getByServiceId: async (serviceId: string) => {
        try {
            const response = await apiClient.get(`service-vehicle/by-service/${serviceId}`);
            return response;
        } catch (error) {
            throw error;
        }    
    },
    create: async (data: any) => {
        try {
            const response = await apiClient.post("service-vehicle/", data);
            return response;
        } catch (error) {
            throw error;
        }    
    },
    patch: async (uuid: string, data: any) => {
        try {
        const response = await apiClient.patch(`service-vehicle/${uuid}/`, data);
        return response;
        } catch (error) {
        throw error;
        }
    },

};
