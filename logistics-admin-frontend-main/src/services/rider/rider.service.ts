import { apiClient } from "@/lib/axios/axios";

export const riderService = {
  getRiderTotalCount: async (params: any) => {
    try {
      const response = await apiClient.get("rider/total-count/", { params });
      return response;
    } catch (error) {
      throw error;
    }
  },
  getRiders: async (params: any) => {
        try {
      const response = await apiClient.get("rider/all/", { params });
      return response;
    } catch (error) {
      throw error;
    }
  }
  ,
  updateRider: async (uuid: string, data: any) => {
    try {
      const response = await apiClient.post(`rider/status/${uuid}/`, data);
      return response;
    } catch (error) {
      throw error;
    }
  }
};
