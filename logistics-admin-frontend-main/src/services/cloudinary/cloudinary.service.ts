
import { apiClient } from "@/lib/axios/axios";

export const cloudinaryService = {
    uploadSingle: async (file: File, folder: string = "vehicles") => {
        const formData = new FormData();
        formData.append("folder", folder);
        formData.append("file", file);
        const response = await apiClient.post("cloudinary/single/", formData, {
            headers: { "Content-Type": "multipart/form-data" },
        });
        return response?.data?.url || response?.data;
    },
};