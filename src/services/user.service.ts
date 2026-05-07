import { apiClient } from './api';
import { UserProfile } from '@fortune-teller/shared';

export const userService = {
  async getProfile(): Promise<UserProfile> {
    return apiClient.get<UserProfile>('/users/me');
  },

  async updateProfile(data: Partial<UserProfile>): Promise<UserProfile> {
    return apiClient.patch<UserProfile>('/users/me', data);
  },

  async deleteAccount(): Promise<void> {
    return apiClient.delete<void>('/users/me');
  },
};
