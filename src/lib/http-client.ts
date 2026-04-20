import axios, { type AxiosInstance, type AxiosRequestConfig } from 'axios';

export interface IHttpClient {
  get<T>(url: string, config?: AxiosRequestConfig): Promise<{ data: T }>;
  post<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<{ data: T }>;
  put<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<{ data: T }>;
  patch<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<{ data: T }>;
  delete<T>(url: string, config?: AxiosRequestConfig): Promise<{ data: T }>;
}

const TOKEN_KEY = 'drivecontrol:token';

const instance: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:3000',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor: attach Bearer token if available
instance.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor: handle 401 by clearing session
instance.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      localStorage.removeItem(TOKEN_KEY);
      window.location.href = '/signin';
    }
    return Promise.reject(error);
  },
);

export { TOKEN_KEY };
export const httpClient: IHttpClient = instance;
