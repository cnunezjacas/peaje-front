import { defineBoot } from '#q-app/wrappers';
import axios, { type AxiosInstance } from 'axios';
import { tokenStorage } from 'src/utils/tokenStorage';

declare module 'vue' {
  interface ComponentCustomProperties {
    $axios: AxiosInstance;
    $api: AxiosInstance;
  }
}

// Be careful when using SSR for cross-request state pollution
// due to creating a Singleton instance here;
// If any client changes this (global) instance, it might be a
// good idea to move this instance creation inside of the
// "export default () => {}" function below (which runs individually
// for each client)
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL as string /* || 'https://api.vialidad.peaje.com' */,
});

api.interceptors.request.use(
  (config) => {
    const isRefreshRequest = config.url === '/auth/refresh';
    const token = isRefreshRequest
      ? tokenStorage.getRefreshToken()
      : tokenStorage.getAccessToken();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error instanceof Error ? error : new Error(String(error)));
  },
);

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      if (originalRequest.url === '/auth/refresh') {
        const { useAuthStore } = await import('src/stores/auth');
        const authStore = useAuthStore();
        authStore.logout();
        return Promise.reject(error instanceof Error ? error : new Error(String(error)));
      }

      originalRequest._retry = true;

      try {
        const { AuthService } = await import('src/services/auth.service');
        const { access_token, refresh_token } = await AuthService.refreshToken();

        const { useAuthStore } = await import('src/stores/auth');
        const authStore = useAuthStore();
        authStore.login(access_token, refresh_token);

        originalRequest.headers.Authorization = `Bearer ${access_token}`;
        return api(originalRequest);
      } catch (refreshError) {
        const { useAuthStore } = await import('src/stores/auth');
        const authStore = useAuthStore();
        authStore.logout();
        return Promise.reject(
          refreshError instanceof Error ? refreshError : new Error(String(refreshError)),
        );
      }
    }

    return Promise.reject(error instanceof Error ? error : new Error(String(error)));
  },
);

export default defineBoot(({ app }) => {
  // for use inside Vue files (Options API) through this.$axios and this.$api

  app.config.globalProperties.$axios = axios;
  // ^ ^ ^ this will allow you to use this.$axios (for Vue Options API form)
  //       so you won't necessarily have to import axios in each vue file

  app.config.globalProperties.$api = api;
  // ^ ^ ^ this will allow you to use this.$api (for Vue Options API form)
  //       so you can easily perform requests against your app's API
});

export { api };
