import { defineStore } from 'pinia';
import type { AuthUser } from 'src/types/auth';
import { tokenStorage } from 'src/utils/tokenStorage';
import { hasAnyRole } from 'src/utils/permissions';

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

  getters: {
    roles: (state): string[] => state.user?.roles ?? [],
    hasRole(): (role: string) => boolean {
      return (role: string): boolean => this.roles.includes(role);
    },
    hasAnyRole(): (roles: readonly string[] | undefined) => boolean {
      return (roles: readonly string[] | undefined): boolean => hasAnyRole(roles, this.roles);
    },
  },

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
