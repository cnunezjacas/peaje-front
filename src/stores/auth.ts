import { defineStore } from 'pinia';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    isAuthenticated: false,
    user: null as null | { id: number; name: string; username: string },
    access_token: null as null | string,
    refresh_token: null as null | string,
  }),

  actions: {
    login(access_token: string, refresh_token: string) {
      this.isAuthenticated = true;
      this.access_token = access_token;
      this.refresh_token = refresh_token;
      localStorage.setItem('access_token', access_token);
      localStorage.setItem('refresh_token', refresh_token);
    },

    setUser(user: { id: number; name: string; username: string }) {
      this.user = user;
    },

    logout() {
      this.isAuthenticated = false;
      this.access_token = null;
      this.refresh_token = null;
      this.user = null;
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
    },

    checkAuth() {
      const access_token = localStorage.getItem('access_token');
      const refresh_token = localStorage.getItem('refresh_token');
      if (access_token && refresh_token) {
        this.isAuthenticated = true;
        this.access_token = access_token;
        this.refresh_token = refresh_token;
        // In a real app, you might want to fetch user data here
      }
    },
  },
});
