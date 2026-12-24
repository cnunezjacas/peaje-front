import { defineRouter } from '#q-app/wrappers';
import {
  createMemoryHistory,
  createRouter,
  createWebHashHistory,
  createWebHistory,
} from 'vue-router';
import routes from './routes';
import { useAuthStore } from 'src/stores/auth';
import { AuthService } from 'src/services/auth.service';
import { isRouteLoading } from './routeLoading';

/*
 * If not building with SSR mode, you can
 * directly export the Router instantiation;
 *
 * The function below can be async too; either use
 * async/await or return a Promise which resolves
 * with the Router instance.
 */

export default defineRouter(function (/* { store, ssrContext } */) {
  const createHistory = process.env.SERVER
    ? createMemoryHistory
    : process.env.VUE_ROUTER_MODE === 'history'
      ? createWebHistory
      : createWebHashHistory;

  const Router = createRouter({
    scrollBehavior: () => ({ left: 0, top: 0 }),
    routes,

    // Leave this as is and make changes in quasar.conf.js instead!
    // quasar.conf.js -> build -> vueRouterMode
    // quasar.conf.js -> build -> publicPath
    history: createHistory(process.env.VUE_ROUTER_BASE),
  });

  Router.beforeEach(async (to, _from, next) => {
    isRouteLoading.value = true;
    const authStore = useAuthStore();
    authStore.checkAuth();

    if (to.matched.some((record) => record.meta.requiresAuth)) {
      if (!authStore.isAuthenticated) {
        next('/login');
        return;
      }

      // Carga el usuario una sola vez para conocer sus roles antes de entrar.
      if (!authStore.user) {
        try {
          const user = await AuthService.userInfo();
          authStore.setUser(user);
        } catch (error) {
          console.error('Error cargando información del usuario:', error);
        }
      }

      const denied = to.matched.some((record) => !authStore.hasAnyRole(record.meta.roles));
      if (denied) {
        next('/');
        return;
      }

      next();
    } else if (to.matched.some((record) => record.meta.requiresGuest)) {
      if (authStore.isAuthenticated) {
        next('/');
      } else {
        next();
      }
    } else {
      next();
    }
  });

  Router.afterEach(() => {
    isRouteLoading.value = false;
  });

  Router.onError(() => {
    isRouteLoading.value = false;
  });

  return Router;
});
