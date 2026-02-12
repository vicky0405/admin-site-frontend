import axios, { type AxiosResponse, type AxiosRequestConfig } from "axios";
import { toCamelCase, toSnakeCase } from "@/utils/appUtils";

export interface ApiResponse<T = unknown> {
  status: "SUCCESS" | "ERROR";
  data: T;
  message?: string;
}

class HttpRequest {
  private baseURL = "https://store-backend-3cmt.onrender.com";

  private axiosInstance = axios.create({
    baseURL: this.baseURL,
    timeout: 10000,
    headers: {
      "Content-Type": "application/json",
    },
  });

  constructor() {
    this.setupInterceptors();
  }

  private setupInterceptors() {
    // Request interceptor
    this.axiosInstance.interceptors.request.use(
      (config) => {
        console.log("Making request to:", config.baseURL + config.url);
        console.log("Request method:", config.method);
        console.log("Request headers:", config.headers);
        console.log("Request data:", config.data);

        // Add auth token if available
        const token = this.getToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }

        // Convert camelCase to snake_case for request data
        // Temporarily disabled for debugging
        // if (config.data) {
        //   config.data = toSnakeCase(config.data);
        //   console.log('Converted request data:', config.data);
        // }

        return config;
      },
      (error) => {
        console.error("Request interceptor error:", error);
        return Promise.reject(error);
      },
    );

    // Response interceptor
    this.axiosInstance.interceptors.response.use(
      (response: AxiosResponse) => {
        console.log("Response received:", response.status, response.statusText);
        console.log("Response data:", response.data);

        // Convert snake_case to camelCase for response data
        if (response.data) {
          response.data = toCamelCase(response.data);
          console.log("Converted response data:", response.data);
        }
        return response;
      },
      (error) => {
        console.error("Response interceptor error:", error);
        console.error("Error status:", error.response?.status);
        console.error("Error data:", error.response?.data);

        if (error.response?.status === 401) {
          // Handle unauthorized - redirect to login
          this.clearToken();
          if (typeof window !== "undefined") {
            window.location.href = "/login";
          }
        }
        return Promise.reject(error);
      },
    );
  }

  private getToken(): string | null {
    if (typeof window === "undefined") return null;
    return localStorage.getItem("accessToken");
  }

  private clearToken(): void {
    if (typeof window === "undefined") return;
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");
  }

  async get<T>(
    url: string,
    config?: AxiosRequestConfig,
  ): Promise<AxiosResponse<ApiResponse<T>>> {
    return this.axiosInstance.get(url, config);
  }

  async post<T>(
    url: string,
    data?: Record<string, unknown>,
    config?: AxiosRequestConfig,
  ): Promise<AxiosResponse<ApiResponse<T>>> {
    return this.axiosInstance.post(url, data, config);
  }

  async put<T>(
    url: string,
    data?: Record<string, unknown>,
    config?: AxiosRequestConfig,
  ): Promise<AxiosResponse<ApiResponse<T>>> {
    return this.axiosInstance.put(url, data, config);
  }

  async delete<T>(
    url: string,
    config?: AxiosRequestConfig,
  ): Promise<AxiosResponse<ApiResponse<T>>> {
    return this.axiosInstance.delete(url, config);
  }
}

const httpRequest = new HttpRequest();
export default httpRequest;
