import { messages } from '../locale/pt-BR';
import type { ApiDataResponse, UpdateUserPayload, User } from '../types/api';
import { request } from '../utils/errors';
import { api } from './api';

export const userService = {
  getUser: (id: number) =>
    request(async () => (await api.get<ApiDataResponse<User>>(`/api/users/${id}`)).data.data, messages.errors.fetchUser),

  updateUser: (id: number, payload: UpdateUserPayload) =>
    request(
      async () => (await api.put<ApiDataResponse<User>>(`/api/users/${id}`, payload)).data.data,
      messages.errors.updateUser,
    ),

  deleteUser: (id: number) =>
    request(async () => {
      await api.delete(`/api/users/${id}`);
    }, messages.errors.deleteUser),
};
