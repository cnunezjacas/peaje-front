<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated class="first-color">
      <q-toolbar class="first-color text-white">
        <q-btn flat round dense icon="menu" class="q-mr-sm" @click="toggleLeftDrawer" />
        <q-separator dark vertical inset />
        <q-btn stretch flat :to="'/'">{{ STRINGS.appName }}</q-btn>

        <q-space />

        <!-- Menú de Gestión (dropdown) -->
        <q-btn-dropdown class="text-sm text-bold" stretch flat :label="STRINGS.management">
          <q-list>
            <template v-for="(item, index) in linksNavLeft" :key="index">
              <TreeItems :item="item" @navigate="handleNavigation" />
            </template>
          </q-list>
        </q-btn-dropdown>

        <q-separator dark vertical />

        <!-- Cambio de tema claro/oscuro -->
        <q-btn
          flat
          round
          dense
          class="q-mx-sm"
          :icon="isDark ? 'light_mode' : 'dark_mode'"
          :aria-label="isDark ? STRINGS.themeLight : STRINGS.themeDark"
          @click="toggleTheme"
        >
          <q-tooltip>{{ isDark ? STRINGS.themeLight : STRINGS.themeDark }}</q-tooltip>
        </q-btn>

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

      <!-- Barra de carga real de la navegación (carga diferida de rutas) -->
      <q-linear-progress
        v-if="isRouteLoading"
        indeterminate
        color="secondary"
        class="route-progress"
      />
    </q-header>

    <!-- Drawer lateral izquierdo con menú de navegación -->
    <q-drawer v-model="leftDrawerOpen" show-if-above class="shadow-10 app-drawer">
      <div class="app-drawer__logo flex flex-center">
        <div class="col-12 q-pa-xl">
          <img src="/images/logo.svg" width="80" height="80" />
        </div>
      </div>

      <q-list class="app-drawer__menu">
        <PrincipalNavLeft
          :nav-link-on="true"
          class-color-text="white"
          :menuItems="linksNavLeft"
          @nav-clicked="handleNavItem"
        />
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
            <p class="text-sm no-margin">© {{ UI.yearProject }} {{ STRINGS.appName }}</p>
            <p class="text-xs no-margin">Todos los derechos reservados.</p>
            <p class="text-xs no-margin"><q-icon name="code" /> {{ UI.version }}</p>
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

import { computed, ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { storeToRefs } from 'pinia';

// Importaciones de componentes
import TreeItems from 'layouts/TreeItems.vue';
import PrincipalNavLeft from 'components/PrincipalNavLeft.vue';

// Importaciones del sistema de autenticación (del proyecto nuevo)
import { AuthService } from 'src/services/auth.service';
import { useAuthStore } from 'src/stores/auth';

// Constantes globales
import { STRINGS } from 'src/utils/strings';
import { UI } from 'src/config/ui';
import { getMenuItems } from 'src/config/navigation';
import { useTheme } from 'src/composables/useTheme';
import type { MenuItem } from 'src/types/menu';
import { isRouteLoading } from 'src/router/routeLoading';

/* =================================================== */
/*  ===== COMPOSABLES Y STORES ===== */
/* =================================================== */
const router = useRouter();

// Tema claro/oscuro
const { isDark, toggleTheme } = useTheme();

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
    label: STRINGS.logout,
    icon: 'door_back',
    level: 1,
  },
];

const linksNavLeft = computed(() => getMenuItems(authStore.roles));

/* =================================================== */
/*  ===== FUNCIONES DE NAVEGACIÓN ===== */
/* =================================================== */

/**
 * Maneja la navegación desde el dropdown de gestión
 * @param {string} id - Ruta o ID del destino
 */
function handleNavigation(id?: string): void {
  if (!id) return;
  void router.push({ path: '/' + id });
}

/** Navegación desde el menú lateral: los grupos solo expanden, no navegan. */
function handleNavItem(item: MenuItem): void {
  if (item.children?.length) return;
  handleNavigation(item.id);
}

/**
 * Maneja los clicks del menú de configuración (Configuración, Ayuda, Cerrar Sesión)
 * @param {Object} item - Item clickeado
 */
const handleConfigClick = (item: { id?: string }): void => {
  if (!item.id) return;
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
  // El guard carga el usuario al navegar; se conserva este respaldo.
  if (authStore.user) return;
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

<style scoped>
.route-progress {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 3px;
}
</style>
