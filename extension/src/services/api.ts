import axios, { AxiosInstance, AxiosResponse } from "axios";
import { HealthResponse, ServerResponse } from "../utils/types";

const getServerUrl = async (): Promise<string> => {
  return new Promise((resolve) => {
    chrome.storage.local.get(["serverUrl"], (result) => {
      resolve(result.serverUrl || "http://localhost:3000");
    });
  });
};

let apiClient: AxiosInstance | null = null;

const getApiClient = async (): Promise<AxiosInstance> => {
  if (!apiClient) {
    const baseURL = await getServerUrl();
    apiClient = axios.create({
      baseURL,
      timeout: 10000,
      headers: {
        "Content-Type": "application/json",
      },
    });

    apiClient.interceptors.request.use(
      (config) => {
        console.log("[API] Request:", config.method?.toUpperCase(), config.url);
        return config;
      },
      (error) => Promise.reject(error)
    );

    apiClient.interceptors.response.use(
      (response) => response,
      (error) => {
        console.error("[API] Error:", error.message);
        return Promise.reject(error);
      }
    );
  }
  return apiClient;
};

export const apiService = {
  async getRoot(): Promise<ServerResponse> {
    const client = await getApiClient();
    const response: AxiosResponse<ServerResponse> = await client.get("/");
    return response.data;
  },

  async getHealth(): Promise<HealthResponse> {
    const client = await getApiClient();
    const response: AxiosResponse<HealthResponse> = await client.get("/health");
    return response.data;
  },

  async resetClient(): Promise<void> {
    apiClient = null;
  },
};
