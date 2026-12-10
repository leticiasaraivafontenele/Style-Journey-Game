import axios from 'axios';
import type { InternalAxiosRequestConfig } from 'axios';
import { config } from '../config/env';
import { ROUTES } from '../constants/routes';
import { clearSession, getAccessToken, setAccessToken } from './session';

/** The backend answers 403 when the access token is invalid or expired. */
const EXPIRED_TOKEN_STATUS = 403;

export const api = axios.create({
  baseURL: config.apiBaseUrl,
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true,
});

api.interceptors.request.use((request) => {
  const token = getAccessToken();
  if (token) {
    request.headers.Authorization = `Bearer ${token}`;
  }
  return request;
});

interface RetryableRequest extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

interface QueueEntry {
  resolve: (token: string) => void;
  reject: (error: unknown) => void;
}

let isRefreshing = false;
let pendingQueue: QueueEntry[] = [];

const flushQueue = (error: unknown, token: string | null) => {
  pendingQueue.forEach(({ resolve, reject }) => (token ? resolve(token) : reject(error)));
  pendingQueue = [];
};

const retryWithToken = (request: RetryableRequest, token: string) => {
  request.headers.Authorization = `Bearer ${token}`;
  return api(request);
};

const refreshAccessToken = async (): Promise<string> => {
  const { data } = await axios.post<{ accessToken: string }>(
    `${config.apiBaseUrl}/api/refreshtoken`,
    {},
    { withCredentials: true },
  );
  return data.accessToken;
};

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config as RetryableRequest | undefined;

    if (error.response?.status !== EXPIRED_TOKEN_STATUS || !originalRequest || originalRequest._retry) {
      return Promise.reject(error);
    }

    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        pendingQueue.push({
          resolve: (token) => resolve(retryWithToken(originalRequest, token)),
          reject,
        });
      });
    }

    originalRequest._retry = true;
    isRefreshing = true;

    try {
      const token = await refreshAccessToken();
      setAccessToken(token);
      flushQueue(null, token);
      return retryWithToken(originalRequest, token);
    } catch (refreshError) {
      flushQueue(refreshError, null);
      clearSession();
      window.location.href = ROUTES.home;
      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  },
);
