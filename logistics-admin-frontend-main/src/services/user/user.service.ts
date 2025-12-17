import { apiClient } from "@/lib/axios/axios";

export const userService = {
	get: async (filters: Record<string, any> = {}) => {
		try {
			const params = new URLSearchParams(filters).toString();
			const response = await apiClient.get(`/user/all?${params}`);

			return response.data;
		} catch (_) {
			return;
		}
	},

	patch: async (uuid: string, data: Record<string, any>) => {
		try {
			const response = await apiClient.patch(`/user/${uuid}`, data);
			return response;
		} catch (_) {
			return;
		}
	},

	delete: async (uuid: string) => {
		try {
			const response = await apiClient.delete(`/user/delete/${uuid}`);
			return response;
		} catch (_) {
			return;
		}
	},
};
