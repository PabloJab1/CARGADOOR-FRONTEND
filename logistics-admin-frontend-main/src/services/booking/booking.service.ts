import { apiClient } from "@/lib/axios/axios";

export const bookingService = {
   getBookingCount: async () => {
        try {
            const response = await apiClient.get("booking/total/");
            return response;
        } catch (error) {
            throw error;
        }
    }
}