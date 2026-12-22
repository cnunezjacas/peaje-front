<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated class="first-color">
      <q-toolbar class="first-color text-white">
        <q-btn flat round dense icon="menu" class="q-mr-sm" @click="toggleLeftDrawer" />
        <q-separator dark vertical inset />
        <q-btn stretch flat :to="'/'">{{ STRINGS.tittleSite }}</q-btn>

        <q-space />

        <!-- Menú de Gestión (dropdown) -->
        <q-btn-dropdown class="text-sm text-bold" stretch flat :label="STRINGS.gestion">
          <q-list>
            <template v-for="(item, index) in linksNavLeft" :key="index">
              <treeItems :item="item" @navigate="handleNavigation" />
            </template>
          </q-list>
        </q-btn-dropdown>

        <q-separator dark vertical />

        <!-- Menú de Usuario (integrado con auth store) -->
        <q-btn-dropdown
          class="text-sm text-bold"
          :label="user?.username || 'Usuario'"
          icon="settings"
          stretch
          flat
        >
          <!-- Cabecera con datos del usuario autenticado -->
          <div class="second-color">
            <div class="row flex justify-start">
              <div class="q-pa-md">
                <q-avatar color="red-5" text-color="white" icon="person" />
              </div>

              <div class="q-pa-md q-mr-lg text-white">
                <!-- Nombre dinámico desde auth store -->
                <p class="noStyle small-font-user">{{ user?.name || 'Usuario' }}</p>
                <q-separator color="green-5" horizontal />
                <p class="noStyle textSubtittle">{{ user?.username || 'Usuario' }}</p>
              </div>
            </div>
          </div>

          <!-- Opciones de configuración -->
          <div class="row">
            <div class="col-12">
              <div class="q-ma-sm">
                <q-list>
                  <PrincipalNavLeft
                    :nav-link-on="false"
                    class-color-text="dark"
                    :menuItems="linksNavsConfig"
                    @nav-clicked="handleConfigClick"
                  />
                </q-list>
              </div>
            </div>
          </div>
        </q-btn-dropdown>
      </q-toolbar>
    </q-header>

    <!-- Drawer lateral izquierdo con menú de navegación -->
    <q-drawer v-model="leftDrawerOpen" show-if-above class="shadow-10 second-color">
      <div class="bg-grey-5 flex flex-center">
        <div class="col-12 q-pa-xl">
          <img src="/images/logo.svg" width="80" height="80" />
        </div>
      </div>

      <q-list>
        <PrincipalNavLeft :nav-link-on="true" class-color-text="white" :menuItems="linksNavLeft" />
      </q-list>
    </q-drawer>

    <!-- Contenido principal -->
    <q-page-container>
      <q-page>
        <router-view />
      </q-page>
    </q-page-container>

    <!-- Footer -->
    <q-footer class="first-color text-white">
      <div class="q-pa-md text-center">
        <div class="flex justify-center">
          <div>
            <p class="text-sm no-margin">© {{ STRINGS.year_project }} {{ STRINGS.tittleSite }}</p>
            <p class="text-xs no-margin">Todos los derechos reservados.</p>
            <p class="text-xs no-margin"><q-icon name="code" /> {{ STRINGS.version }}</p>
          </div>
        </div>
      </div>
    </q-footer>
  </q-layout>
</template>

<script setup lang="ts">
/**
 * @module MainLayout
 * @description Layout principal de la aplicación autenticada.
 * Integra el sistema de menús modulares con el sistema de autenticación JWT.
 */

import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { storeToRefs } from 'pinia';
//import { useQuasar } from 'quasar';

// Importaciones de componentes
import treeItems from 'layouts/treeItems.vue';
import PrincipalNavLeft from 'components/PrincipalNavLeft.vue';

// Importaciones del sistema de autenticación (del proyecto nuevo)
import { AuthService } from 'src/services/auth.service';
import { useAuthStore } from 'src/stores/auth';

// Constantes globales
import { STRINGS } from 'src/utils/string.js';
import { UtilsIcons } from 'src/utils/UtilsIcons';

/* =================================================== */
/*  ===== COMPOSABLES Y STORES ===== */
/* =================================================== */
const router = useRouter();
//const $q = useQuasar();

// Auth store (del proyecto nuevo)
const authStore = useAuthStore();
const { user } = storeToRefs(authStore);

/* =================================================== */
/*  ===== ESTADO REACTIVO ===== */
/* =================================================== */
const leftDrawerOpen = ref(false);

/* =================================================== */
/*  ===== CONFIGURACIÓN DE MENÚS ===== */
/* =================================================== */

/**
 * Items del menú de configuración (esquina superior derecha)
 */
const linksNavsConfig = [
  {
    id: 'config',
    label: 'Configuración',
    icon: 'settings',
    level: 1,
  },
  {
    id: 'help',
    label: STRINGS.help,
    icon: 'help',
    level: 1,
  },
  {
    id: 'logout',
    label: STRINGS.close_seccion,
    icon: 'door_back',
    level: 1,
  },
];

/**
 * Items del menú principal de navegación (drawer lateral y dropdown)
 * Estructura jerárquica: Nomencladores, Entidades, Almacén, etc.
 */
const linksNavLeft = [
  {
    id: STRINGS.gestionNomencladoresLowercase,
    label: STRINGS.nomenclator,
    icon: 'bi-boxes',
    level: 1,
    children: [
      {
        idPadre: STRINGS.gestionNomencladoresLowercase,
        label: STRINGS.components,
        level: 2,
        icon: 'bi-box',
        children: [
          {
            id: STRINGS.province.toLowerCase(),
            idPadre: STRINGS.gestionNomencladoresLowercase,
            label: STRINGS.province,
            level: 3,
            icon: UtilsIcons(STRINGS.provinciaLowercase),
          },
          {
            id: STRINGS.municipality.toLowerCase(),
            label: STRINGS.municipality,
            idPadre: STRINGS.gestionNomencladoresLowercase,
            level: 3,
            icon: UtilsIcons(STRINGS.municipioLowercase),
          },
          {
            id: STRINGS.organismoLowercase,
            label: STRINGS.organismoLowercase,
            idPadre: STRINGS.gestionNomencladoresLowercase,
            level: 3,
            icon: 'bi-building',
          },
          {
            id: STRINGS.gestionBancoLowercase,
            label: STRINGS.gestionBanco,
            idPadre: STRINGS.gestionNomencladoresLowercase,
            level: 3,
            icon: 'folder',
            children: [
              {
                id: STRINGS.tipoCuentaLowercaseURL,
                idPadre: STRINGS.gestionBancoLowercase,
                label: STRINGS.tipoCuentaLowercaseURL,
                level: 4,
                icon: 'bi-credit-card',
              },
              {
                id: STRINGS.bancoLowercase,
                label: STRINGS.bancoLowercase,
                idPadre: STRINGS.gestionBancoLowercase,
                level: 4,
                icon: 'bi-bank',
              },
            ],
          },
          {
            id: STRINGS.currency.toLowerCase(),
            label: STRINGS.currency.toLowerCase(),
            idPadre: STRINGS.gestionNomencladoresLowercase,
            level: 3,
            icon: 'bi-coin',
          },
          {
            id: STRINGS.vehiculosLowercase,
            label: STRINGS.vehiculosLowercase,
            idPadre: STRINGS.gestionNomencladoresLowercase,
            level: 3,
            icon: 'bi-car-front',
          },
          {
            id: STRINGS.exempt.toLowerCase(),
            label: STRINGS.exempt.toLowerCase(),
            idPadre: STRINGS.gestionNomencladoresLowercase,
            level: 3,
            icon: 'bi-collection',
          },
          {
            id: STRINGS.voucher.toLowerCase(),
            label: STRINGS.voucher.toLowerCase(),
            idPadre: STRINGS.gestionNomencladoresLowercase,
            level: 3,
            icon: 'bi-receipt-cutoff',
          },
          {
            id: STRINGS.formaDePagoLowercaseURL,
            label: STRINGS.formaDePagoLowercase,
            idPadre: STRINGS.gestionNomencladoresLowercase,
            level: 3,
            icon: 'bi-cash-coin',
          },
        ],
      },
      {
        idPadre: STRINGS.gestionNomencladoresLowercase,
        label: STRINGS.reports,
        level: 2,
        icon: 'bi-file-earmark-pdf',
      },
    ],
  },
  {
    id: STRINGS.gestionEntidadLowercase,
    label: STRINGS.entity,
    icon: 'bi-house-gear',
    level: 1,
    children: [
      {
        idPadre: STRINGS.gestionEntidadLowercase,
        label: STRINGS.components,
        level: 2,
        icon: 'bi-box',
        children: [
          {
            id: STRINGS.account.toLowerCase(),
            label: STRINGS.account.toLowerCase(),
            idPadre: STRINGS.gestionEntidadLowercase,
            level: 3,
            icon: 'bi-person-lines-fill',
          },
          {
            id: STRINGS.estacionesLowercase,
            label: STRINGS.name_estaciones,
            idPadre: STRINGS.gestionEntidadLowercase,
            level: 3,
            icon: 'bi-cloud-sun',
          },
          {
            id: STRINGS.areasDeTrabajoLowercase,
            label: STRINGS.name_areas_trabajo,
            idPadre: STRINGS.gestionEntidadLowercase,
            level: 3,
            icon: 'bi-cone-striped',
          },
          {
            id: STRINGS.puntosDeVentasLowercase,
            label: STRINGS.name_puntos_venta,
            idPadre: STRINGS.gestionEntidadLowercase,
            level: 3,
            icon: 'bi-shop-window',
          },
          {
            id: STRINGS.terminalLowercase,
            label: STRINGS.name_terminal,
            idPadre: STRINGS.gestionEntidadLowercase,
            level: 3,
            icon: 'bi-buildings',
          },
          {
            id: STRINGS.operadoresLowercase,
            label: STRINGS.name_operadores,
            idPadre: STRINGS.gestionEntidadLowercase,
            level: 3,
            icon: 'bi-person-video3',
          },
          {
            id: STRINGS.clientesLowercase,
            label: STRINGS.name_clientes,
            idPadre: STRINGS.gestionEntidadLowercase,
            level: 3,
            icon: 'bi-people-fill',
          },
          {
            id: STRINGS.tramitadorLowercase,
            label: STRINGS.name_tramitador,
            idPadre: STRINGS.gestionEntidadLowercase,
            level: 3,
            icon: 'bi-person-raised-hand',
          },
        ],
      },
      {
        idPadre: STRINGS.gestionEntidadLowercase,
        label: STRINGS.reports,
        level: 2,
        icon: 'bi-file-earmark-pdf',
      },
    ],
  },
  {
    id: STRINGS.gestionAlmacenLowercase,
    label: STRINGS.store,
    icon: 'bi-shop',
    level: 1,
    children: [
      {
        idPadre: STRINGS.gestionAlmacenLowercase,
        label: STRINGS.components,
        level: 2,
        icon: 'bi-box',
        children: [
          {
            id: STRINGS.tarjeta_blancaLowercase,
            label: STRINGS.name_tarjeta_blanca,
            idPadre: STRINGS.gestionAlmacenLowercase,
            level: 3,
            icon: UtilsIcons(STRINGS.tarjeta_blancaLowercase),
          },
          {
            id: STRINGS.tarjeta_producidaLowercase,
            label: STRINGS.name_tarjeta_producida,
            idPadre: STRINGS.gestionAlmacenLowercase,
            level: 3,
            icon: UtilsIcons(STRINGS.tarjeta_producidaLowercase),
          },
          {
            id: STRINGS.proveedorLowercase,
            label: STRINGS.supplier,
            idPadre: STRINGS.gestionAlmacenLowercase,
            level: 3,
            icon: UtilsIcons(STRINGS.proveedorLowercase),
          },
          {
            id: STRINGS.recepcion_de_tarjeta_blancaLowercase,
            label: STRINGS.name_recepcion_de_tarjeta_blanca,
            idPadre: STRINGS.gestionAlmacenLowercase,
            level: 3,
            icon: 'bi-postcard',
          },
          {
            id: STRINGS.recepcion_de_tarjeta_producidaLowercase,
            label: STRINGS.name_recepcion_de_tarjeta_producida,
            idPadre: STRINGS.gestionAlmacenLowercase,
            level: 3,
            icon: 'bi-postcard-fill',
          },
          {
            id: STRINGS.salida_de_tarjeta_producidaLowercase,
            label: STRINGS.name_salida_de_tarjeta_producida,
            idPadre: STRINGS.gestionAlmacenLowercase,
            level: 3,
            icon: 'bi-send-check',
          },
          {
            id: STRINGS.visualizar_movimientos_internosLowercase,
            label: STRINGS.name_visualizar_movimientos_internos,
            idPadre: STRINGS.gestionAlmacenLowercase,
            level: 3,
            icon: 'bi-arrow-down-up',
          },
        ],
      },
      {
        idPadre: STRINGS.gestionAlmacenLowercase,
        label: STRINGS.reports,
        level: 2,
        icon: 'bi-file-earmark-pdf',
      },
    ],
  },
  { type: 'separator', id: 'separator-1' },
  { id: 'orden_de_trabajo', label: 'Orden de Trabajo', icon: 'bi-card-checklist', level: 1 },
  { id: 'tarjeta', label: 'Tarjeta', icon: 'bi-card-heading', level: 1 },
  { id: 'transaccion', label: 'Transacción', icon: 'bi-minecart-loaded', level: 1 },
  { id: 'facturación', label: 'Facturación', icon: 'bi-currency-exchange', level: 1 },
  { id: 'contabilizacion', label: 'Contabilización', icon: 'bi-ui-checks', level: 1 },
  { id: 'colecta', label: 'Colecta', icon: 'bi-safe', level: 1 },
  {
    idPadre: STRINGS.gestionEntidadLowercase,
    label: STRINGS.report,
    level: 1,
    icon: 'bi-file-earmark-pdf',
  },
];

/* =================================================== */
/*  ===== FUNCIONES DE NAVEGACIÓN ===== */
/* =================================================== */

/**
 * Maneja la navegación desde el dropdown de gestión
 * @param {string} id - Ruta o ID del destino
 */
function handleNavigation(id: string): void {
  void router.push({ path: '/' + id });
}

/**
 * Maneja los clicks del menú de configuración (Configuración, Ayuda, Cerrar Sesión)
 * @param {Object} item - Item clickeado
 */
const handleConfigClick = (item: { id: string }): void => {
  switch (item.id) {
    case 'logout':
      void logout();
      break;
    case 'config':
      void router.push('/configuracion');
      break;
    case 'help':
      void router.push('/ayuda');
      break;
    default:
      void router.push({ path: '/' + item.id });
  }
};

/**
 * Cierra sesión usando el auth store del proyecto nuevo
 * Limpia el token y redirige al login
 */
const logout = async (): Promise<void> => {
  authStore.logout();
  await router.push('/login');
};

/**
 * Cambiar contraseña (placeholder para implementar)
 * TODO: Crear diálogo de cambio de contraseña
 */
/* const changePassword = (): void => {
  $q.notify({
    type: 'info',
    message: 'Funcionalidad de cambio de contraseña pendiente de implementar',
  })
} */

/* =================================================== */
/*  ===== FUNCIONES DE UI ===== */
/* =================================================== */

/**
 * Toggle del drawer lateral
 */
function toggleLeftDrawer(): void {
  leftDrawerOpen.value = !leftDrawerOpen.value;
}

/* =================================================== */
/*  ===== CICLO DE VIDA ===== */
/* =================================================== */

/**
 * Al montar el componente:
 * - Cargar información del usuario autenticado
 * - Verificar que el token sigue siendo válido
 */
onMounted(() => {
  AuthService.userInfo()
    .then((res) => {
      authStore.setUser(res);
    })
    .catch((err) => {
      console.error('Error cargando información del usuario:', err);
      // Si falla (token expirado), el guard de ruta debería redirigir al login
    });
});
</script>
