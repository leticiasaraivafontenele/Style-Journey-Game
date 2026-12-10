import { messages } from '../locale/pt-BR';
import type { LoginCredentials, LoginResponse, RegisterPayload, RegisterResponse } from '../types/api';
import { request } from '../utils/errors';
import { api } from './api';

export const authService = {
  login: (credentials: LoginCredentials) =>
    request(async () => (await api.post<LoginResponse>('/api/login', credentials)).data, messages.errors.login),

  register: (payload: RegisterPayload) =>
    request(async () => (await api.post<RegisterResponse>('/api/register', payload)).data, messages.errors.register),

  logout: () =>
    request(async () => {
      await api.post('/api/logout');
    }, messages.errors.logout),
};
