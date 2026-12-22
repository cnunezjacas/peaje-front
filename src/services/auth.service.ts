import { api } from 'src/boot/axios';
import type { AuthUser, ChangePasswordPayload, LoginResponse } from 'src/types/auth';

export const AuthService = {
  login: async (username: string, password: string): Promise<LoginResponse> => {
    const response = await api.post<LoginResponse>('/auth/login', {
      username,
      password,
    });
    return response.data;
  },
  userInfo: async (): Promise<AuthUser> => {
    const response = await api.get<AuthUser>('auth/userInfo');
    return response.data;
  },
  changePassword: async (oldPassword: string, newPassword: string): Promise<void> => {
    const payload: ChangePasswordPayload = { oldPassword, newPassword };
    await api.post<void>('/auth/change-password', payload);
  },
  refreshToken: async (): Promise<LoginResponse> => {
    const response = await api.post<LoginResponse>('/auth/refresh');
    return response.data;
  },
};
