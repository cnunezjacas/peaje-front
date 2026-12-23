import type { RouteRecordRaw } from 'vue-router';
import { getModuleRoutes } from 'src/config/navigation';

const routes: RouteRecordRaw[] = [
  /* ============================================ */
  /* ===== RUTA PÚBLICA: LOGIN ===== */
  /* ============================================ */
  {
    path: '/login',
    component: () => import('layouts/AuthLayout.vue'),
    children: [
      {
        path: '',
        name: 'login',
        component: () => import('pages/LoginPage.vue'),
        meta: { requiresGuest: true },
      },
    ],
  },

  /* ============================================ */
  /* ===== RUTAS PROTEGIDAS (con MainLayout) ===== */
  /* ============================================ */
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    meta: { requiresAuth: true },
    children: [
      /* ===== Página principal ===== */
      {
        path: '',
        name: 'index',
        component: () => import('pages/IndexPage.vue'),
        meta: {
          breadcrumb: 'Inicio',
          icon: 'house',
          requiresAuth: true,
        },
      },

      /* ============================================ */
      /* ===== PÁGINAS AUXILIARES ===== */
      /* ============================================ */
      {
        path: 'ayuda',
        name: 'ayuda',
        component: () => import('pages/PageAyuda.vue'),
        meta: {
          breadcrumb: 'Ayuda',
          icon: 'help',
          requiresAuth: true,
        },
      },
      {
        path: 'configuracion',
        name: 'configuracion',
        component: () => import('pages/PageConfiguracion.vue'),
        meta: {
          breadcrumb: 'Configuración',
          icon: 'settings',
          requiresAuth: true,
        },
      },

      /* ============================================ */
      /* ===== MÓDULOS DE GESTIÓN (generados) ===== */
      /* ============================================ */
      ...getModuleRoutes(),
    ],
  },

  /* ============================================ */
  /* ===== RUTA 404 (siempre al final) ===== */
  /* ============================================ */
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue'),
  },
];

export default routes;
