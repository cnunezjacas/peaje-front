import { defineStore } from 'pinia';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    isAuthenticated: false,
    user: null as null | { id: number; name: string; username: string },
    token: null as null | string,
  }),

  actions: {
    login(token: string) {
      this.isAuthenticated = true;
      this.token = token;
      localStorage.setItem('token', token);
    },

    setUser(user: { id: number; name: string; username: string }) {
      this.user = user;
    },

    logout() {
      this.isAuthenticated = false;
      this.token = null;
      this.user = null;
      localStorage.removeItem('token');
    },

    checkAuth() {
      const token = localStorage.getItem('token');
      if (token) {
        this.isAuthenticated = true;
        this.token = token;
        // In a real app, you might want to fetch user data here
      }
    },
  },
});
