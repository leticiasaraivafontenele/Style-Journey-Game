import { messages } from '../locale/pt-BR';
import type {
  ApiDataResponse,
  EvaluateLevelPayload,
  LevelCompleted,
  SaveLevelPayload,
  UpdateLevelPayload,
} from '../types/api';
import { request } from '../utils/errors';
import { api } from './api';

export const levelService = {
  saveLevel: (payload: SaveLevelPayload) =>
    request(
      async () => (await api.post<ApiDataResponse<LevelCompleted>>('/api/levels', payload)).data.data,
      messages.errors.saveLevel,
    ),

  evaluateLevel: (payload: EvaluateLevelPayload) =>
    request(
      async () => (await api.post<ApiDataResponse<LevelCompleted>>('/api/levels/evaluate', payload)).data.data,
      messages.errors.evaluateLevel,
    ),

  getLevelsByUser: (idUser: number) =>
    request(
      async () => (await api.get<ApiDataResponse<LevelCompleted[]>>(`/api/levels/user/${idUser}`)).data.data,
      messages.errors.fetchLevels,
    ),

  getLevelByUserAndLevel: (idUser: number, level: number) =>
    request(
      async () =>
        (await api.get<ApiDataResponse<LevelCompleted>>(`/api/levels/user/${idUser}/level/${level}`)).data.data,
      messages.errors.fetchLevel,
    ),

  updateLevel: (id: number, payload: UpdateLevelPayload) =>
    request(
      async () => (await api.put<ApiDataResponse<LevelCompleted>>(`/api/levels/${id}`, payload)).data.data,
      messages.errors.updateLevel,
    ),

  deleteLevel: (id: number) =>
    request(async () => {
      await api.delete(`/api/levels/${id}`);
    }, messages.errors.deleteLevel),
};
