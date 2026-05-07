import { apiClient } from './api';
import { Fortune, FortuneRequest, FortuneHistory } from '@fortune-teller/shared';

export const fortuneService = {
  async createFortune(request: FortuneRequest): Promise<Fortune> {
    return apiClient.post<Fortune>('/fortunes', request);
  },

  async getFortuneHistory(params?: {
    category?: string;
    startDate?: Date;
    endDate?: Date;
    page?: number;
    pageSize?: number;
  }): Promise<FortuneHistory> {
    return apiClient.get<FortuneHistory>('/fortunes', { params });
  },

  async getFortuneById(id: string): Promise<Fortune> {
    return apiClient.get<Fortune>(`/fortunes/${id}`);
  },

  async deleteFortune(id: string): Promise<void> {
    return apiClient.delete<void>(`/fortunes/${id}`);
  },
};
