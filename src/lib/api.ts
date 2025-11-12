import axios, { AxiosInstance, InternalAxiosRequestConfig } from 'axios';
import Cookies from 'js-cookie';
import { logout } from './auth';

// 創建一個通用的 axios 實例，用於所有 API 請求
export function createApiInstance(baseURL: string): AxiosInstance {
    const instance = axios.create({
        baseURL,
        headers: {
            'Content-Type': 'application/json',
        },
        timeout: 10000,
    });

    // 請求攔截器 - 自動添加 token
    instance.interceptors.request.use(
        (config: InternalAxiosRequestConfig) => {
            const token = Cookies.get('token');
            if (token && config.headers) {
                config.headers.Authorization = `Bearer ${token}`;
            }
            return config;
        },
        (error) => {
            return Promise.reject(error);
        }
    );

    // 回應攔截器 - 處理 401 錯誤
    instance.interceptors.response.use(
        (response) => {
            return response;
        },
        (error) => {
            // 如果是 401 未授權錯誤，清除 token 並重導向到登入頁
            if (error.response?.status === 401) {
                logout();
                // 只在客戶端環境執行重導向
                if (typeof window !== 'undefined') {
                    window.location.href = '/';
                }
            }
            return Promise.reject(error);
        }
    );

    return instance;
}

// 從環境變數獲取 API URL，如果未設置則使用預設值
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://api.zhienw.com';

// 預設的 API 實例
export const apiInstance = createApiInstance(`${API_BASE_URL}/website`);
export const authApiInstance = createApiInstance(`${API_BASE_URL}/auth`);
