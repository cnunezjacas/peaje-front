import { defineStore } from 'pinia';
import type { AuthUser } from 'src/types/auth';
import { tokenStorage } from 'src/utils/tokenStorage';

interface AuthState {
  isAuthenticated: boolean;
  user: AuthUser | null;
  access_token: string | null;
  refresh_token: string | null;
}

export const useAuthStore = defineStore('auth', {
  state: (): AuthState => ({
    isAuthenticated: false,
    user: null,
    access_token: null,
    refresh_token: null,
  }),

  actions: {
    login(access_token: string, refresh_token: string) {
      this.isAuthenticated = true;
      this.access_token = access_token;
      this.refresh_token = refresh_token;
      tokenStorage.saveTokens(access_token, refresh_token);
    },

    setUser(user: AuthUser) {
      this.user = user;
    },

    logout() {
      this.isAuthenticated = false;
      this.access_token = null;
      this.refresh_token = null;
      this.user = null;
      tokenStorage.clearTokens();
    },

    checkAuth() {
      const access_token = tokenStorage.getAccessToken();
      const refresh_token = tokenStorage.getRefreshToken();
      if (access_token && refresh_token) {
        this.isAuthenticated = true;
        this.access_token = access_token;
        this.refresh_token = refresh_token;
        // In a real app, you might want to fetch user data here
      }
    },
  },
});
