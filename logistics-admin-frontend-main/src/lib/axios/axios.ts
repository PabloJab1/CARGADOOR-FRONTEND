import useAuthStore from "@/stores/auth/useAuthStore";
import axios, { type AxiosRequestConfig } from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

export interface CustomConfig extends AxiosRequestConfig {
  skipAuthenticationRedirection?: boolean;
}

apiClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().bearerToken;
  if (token) {
    config.headers.set("Authorization", `Bearer ${token}`);
  }

  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const config = error.config as CustomConfig;
    const { logout } = useAuthStore.getState();

    if (
      error.response?.status === 401 &&
      !config?.skipAuthenticationRedirection
    ) {
      logout();
      localStorage.removeItem("authToken");
      window.location.href = "/";
    }

    return Promise.reject(error);
  },
);
