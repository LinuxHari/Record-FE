import axios from "axios";
import type {
  AxiosInstance,
  InternalAxiosRequestConfig,
  AxiosResponse,
  AxiosError,
} from "axios";

import { env } from "@/env";

const api: AxiosInstance = axios.create({
  baseURL: env.NEXT_PUBLIC_API_BASE_URL,
  //   timeout: 5000,
});

api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  return config;
});

api.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError) => {
    const refreshEndpoint = "/auth/refresh"
    if (error.response?.status !== 401 || !error.config || error.config.url?.includes(refreshEndpoint)) return Promise.reject(error);

    return api.post("/auth/refresh", {}, { withCredentials: true }).then(() => {
      const originalRequest = error.config;
      return api(originalRequest!);
    });
  },
);

export default api;
