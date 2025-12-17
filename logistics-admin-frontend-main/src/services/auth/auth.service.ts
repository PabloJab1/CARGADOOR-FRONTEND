import { apiClient, type CustomConfig } from "@/lib/axios/axios";

export const authService = {
  signIn: async (body: { email: string; password: string }) => {
    const response = await apiClient.post("auth/login/", body, {
      skipAuthenticationRedirection: true,
    } as CustomConfig);

    if (response?.data?.user?.role !== "admin") {
      throw new Error("Unauthorized");
    }

    return response;
  },
};
