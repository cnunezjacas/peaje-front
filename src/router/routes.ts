import type { RouteRecordRaw } from 'vue-router';
import { STRINGS } from 'utils/string.js';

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
      /* ===== NOMENCLADORES ===== */
      /* ============================================ */
      {
        path: STRINGS.provinciaLowercase,
        name: 'provincia',
        component: () => import('pages/manage/nomenclator/view/content_page.vue'),
        meta: {
          breadcrumb: STRINGS.name_provincia,
          icon: 'post_add',
          requiresAuth: true,
        },
      },
      {
        path: STRINGS.municipioLowercase,
        name: 'municipio',
        component: () => import('pages/manage/nomenclator/view/content_page.vue'),
        meta: {
          breadcrumb: STRINGS.name_municipio,
          icon: 'post_add',
          requiresAuth: true,
        },
      },
      {
        path: STRINGS.organismoLowercase,
        name: 'organismo',
        component: () => import('pages/manage/nomenclator/view/content_page.vue'),
        meta: {
          breadcrumb: STRINGS.organismoLowercase,
          icon: 'post_add',
          requiresAuth: true,
        },
      },
      {
        path: STRINGS.bancoLowercase,
        name: 'banco',
        component: () => import('pages/manage/nomenclator/view/content_page.vue'),
        meta: {
          breadcrumb: STRINGS.bancoLowercase,
          icon: 'post_add',
          requiresAuth: true,
        },
      },
      {
        path: STRINGS.monedasLowercase,
        name: 'moneda',
        component: () => import('pages/manage/nomenclator/view/content_page.vue'),
        meta: {
          breadcrumb: STRINGS.monedasLowercase,
          icon: 'post_add',
          requiresAuth: true,
        },
      },
      {
        path: STRINGS.vehiculosLowercase,
        name: 'vehiculo',
        component: () => import('pages/manage/nomenclator/view/content_page.vue'),
        meta: {
          breadcrumb: STRINGS.vehiculosLowercase,
          icon: 'post_add',
          requiresAuth: true,
        },
      },
      {
        path: STRINGS.exentoLowercase,
        name: 'exento',
        component: () => import('pages/manage/nomenclator/view/content_page.vue'),
        meta: {
          breadcrumb: STRINGS.exentoLowercase,
          icon: 'post_add',
          requiresAuth: true,
        },
      },
      {
        path: STRINGS.comprobanteLowercase,
        name: 'comprobante',
        component: () => import('pages/manage/nomenclator/view/content_page.vue'),
        meta: {
          breadcrumb: STRINGS.comprobanteLowercase,
          icon: 'post_add',
          requiresAuth: true,
        },
      },
      {
        path: STRINGS.formaDePagoLowercaseURL,
        name: 'formaDePago',
        component: () => import('pages/manage/nomenclator/view/content_page.vue'),
        meta: {
          breadcrumb: 'Forma de Pago',
          icon: 'post_add',
          requiresAuth: true,
        },
      },
      {
        path: STRINGS.tipoCuentaLowercaseURL,
        name: 'tipoCuenta',
        component: () => import('pages/manage/nomenclator/view/content_page.vue'),
        meta: {
          breadcrumb: 'Tipo de Cuenta',
          icon: 'post_add',
          requiresAuth: true,
        },
      },

      /* ============================================ */
      /* ===== ENTIDADES ===== */
      /* ============================================ */
      {
        path: STRINGS.cuentaLowercase,
        name: 'cuenta',
        component: () => import('pages/manage/entity/view/content_page.vue'),
        meta: {
          breadcrumb: STRINGS.cuentaLowercase,
          icon: 'post_add',
          requiresAuth: true,
        },
      },
      {
        path: STRINGS.estacionesLowercase,
        name: 'estaciones',
        component: () => import('pages/manage/entity/view/content_page.vue'),
        meta: {
          breadcrumb: STRINGS.estacionesLowercase,
          icon: 'post_add',
          requiresAuth: true,
        },
      },
      {
        path: STRINGS.areasDeTrabajoLowercase,
        name: 'areasDeTrabajo',
        component: () => import('pages/manage/entity/view/content_page.vue'),
        meta: {
          breadcrumb: 'Áreas de Trabajo',
          icon: 'post_add',
          requiresAuth: true,
        },
      },
      {
        path: STRINGS.puntosDeVentasLowercase,
        name: 'puntosDeVentas',
        component: () => import('pages/manage/entity/view/content_page.vue'),
        meta: {
          breadcrumb: 'Puntos de Venta',
          icon: 'post_add',
          requiresAuth: true,
        },
      },
      {
        path: STRINGS.terminalLowercase,
        name: 'terminal',
        component: () => import('pages/manage/entity/view/content_page.vue'),
        meta: {
          breadcrumb: STRINGS.terminalLowercase,
          icon: 'post_add',
          requiresAuth: true,
        },
      },
      {
        path: STRINGS.operadoresLowercase,
        name: 'operadores',
        component: () => import('pages/manage/entity/view/content_page.vue'),
        meta: {
          breadcrumb: STRINGS.operadoresLowercase,
          icon: 'post_add',
          requiresAuth: true,
        },
      },
      {
        path: STRINGS.clientesLowercase,
        name: 'clientes',
        component: () => import('pages/manage/entity/view/content_page.vue'),
        meta: {
          breadcrumb: STRINGS.clientesLowercase,
          icon: 'post_add',
          requiresAuth: true,
        },
      },
      {
        path: STRINGS.tramitadorLowercase,
        name: 'tramitador',
        component: () => import('pages/manage/entity/view/content_page.vue'),
        meta: {
          breadcrumb: STRINGS.tramitadorLowercase,
          icon: 'post_add',
          requiresAuth: true,
        },
      },

      /* ============================================ */
      /* ===== ALMACÉN ===== */
      /* ============================================ */
      {
        path: STRINGS.tarjeta_blancaLowercase,
        name: 'tarjetaBlanca',
        component: () => import('pages/manage/store/view/content_page.vue'),
        meta: {
          breadcrumb: STRINGS.tarjeta_blancaLowercase,
          icon: 'post_add',
          requiresAuth: true,
        },
      },
      {
        path: STRINGS.proveedorLowercase,
        name: 'proveedor',
        component: () => import('pages/manage/store/view/content_page.vue'),
        meta: {
          breadcrumb: STRINGS.proveedorLowercase,
          icon: 'post_add',
          requiresAuth: true,
        },
      },
      {
        path: STRINGS.tarjeta_producidaLowercase,
        name: 'tarjetaProducida',
        component: () => import('pages/manage/store/view/content_page.vue'),
        meta: {
          breadcrumb: STRINGS.tarjeta_producidaLowercase,
          icon: 'post_add',
          requiresAuth: true,
        },
      },
      {
        path: STRINGS.recepcion_de_tarjeta_blancaLowercase,
        name: 'recepcionTarjetaBlanca',
        component: () => import('pages/manage/store/view/content_page.vue'),
        meta: {
          breadcrumb: STRINGS.recepcion_de_tarjeta_blancaLowercase,
          icon: 'post_add',
          requiresAuth: true,
        },
      },
      {
        path: STRINGS.recepcion_de_tarjeta_producidaLowercase,
        name: 'recepcionTarjetaProducida',
        component: () => import('pages/manage/store/view/content_page.vue'),
        meta: {
          breadcrumb: STRINGS.recepcion_de_tarjeta_producidaLowercase,
          icon: 'post_add',
          requiresAuth: true,
        },
      },
      {
        path: STRINGS.salida_de_tarjeta_producidaLowercase,
        name: 'salidaTarjetaProducida',
        component: () => import('pages/manage/store/view/content_page.vue'),
        meta: {
          breadcrumb: STRINGS.salida_de_tarjeta_producidaLowercase,
          icon: 'post_add',
          requiresAuth: true,
        },
      },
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
