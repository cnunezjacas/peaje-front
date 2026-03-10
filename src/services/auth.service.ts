import { api } from 'src/boot/axios';

export const AuthService = {
  login: async (username: string, password: string) => {
    const response = await api.post('/auth/login', {
      username,
      password,
    });
    return response.data;
  },
  userInfo: async () => {
    const response = await api.get('auth/userInfo');
    return response.data;
  },
};
