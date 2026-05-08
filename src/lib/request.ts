import axios, { AxiosRequestConfig } from "axios";
import { message } from "antd";
import { tokenManager } from "./tokenManager";

export const request = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
});

request.interceptors.request.use(
  (config) => {
    const accessToken = tokenManager.getAccessToken();
    if (accessToken) {
      config.headers["Authorization"] = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

request.interceptors.response.use(
  (response) => {
    // 假设后端返回的统一结构是 { code, msg, data }
    // 我们在这里直接返回 data 部分，剥离了 axios 的外层
    return response.data.data;
  },
  (error) => {
    if (error.response?.status === 401) {
      tokenManager.removeAccessToken();
      tokenManager.removeRefreshToken();
      window.location.href = "/login";
      return Promise.reject(error);
    }
    const errorMessage =
      error.response?.data?.message || error.message || "未知错误";
    message.error(errorMessage);
    return Promise.reject(error);
  },
);

// 二次封装泛型请求方法，覆盖 Axios 默认的类型推导
export const http = {
  get<T = unknown>(url: string, config?: AxiosRequestConfig): Promise<T> {
    return request.get(url, config);
  },
  post<T = unknown>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig,
  ): Promise<T> {
    return request.post(url, data, config);
  },
  put<T = unknown>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig,
  ): Promise<T> {
    return request.put(url, data, config);
  },
  delete<T = unknown>(url: string, config?: AxiosRequestConfig): Promise<T> {
    return request.delete(url, config);
  },
};
