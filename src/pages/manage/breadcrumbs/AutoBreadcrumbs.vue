<template>
  <q-breadcrumbs>
    <q-breadcrumbs-el
      v-for="(crumb, index) in breadcrumbs"
      :key="index"
      :label="crumb.label"
      :icon="crumb.icon"
      :to="crumb.to"
      class="textBreadcrumbs"
    />
  </q-breadcrumbs>
</template>

<script setup lang="ts">
/**
 * @module AutoBreadcrumbs
 * @description Componente de navegación breadcrumbs que se genera automáticamente
 * basándose en la ruta actual de Vue Router. Soporta personalización de iconos
 * vía props y metadata de rutas.
 */

import { ref, watch, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import imports from 'src/utils/imports';
import { UtilsIcons } from 'src/utils/utilsIcons';

interface Breadcrumb {
  label: string;
  to?: string;
  icon?: string;
}

/**
 * Props del componente
 * @property icon - Icono personalizado para todos los segmentos (opcional)
 *                  Si no se proporciona, usa el icono de meta.icon o 'folder'
 */
const props = withDefaults(
  defineProps<{
    icon?: string | null;
  }>(),
  {
    icon: null,
  },
);

/**
 * Estado reactivo que contiene el array de breadcrumbs
 * Cada breadcrumb tiene: label, icon, to
 */
const breadcrumbs = ref<Breadcrumb[]>([]);

/**
 * Acceso a la ruta actual de Vue Router
 */
const route = useRoute();

/**
 * Genera el array de breadcrumbs basado en la ruta actual
 * Prioridad de iconos:
 * 1. Icono del módulo en `utilsIcons.ts` (según el nombre de la ruta)
 * 2. Icono de la prop (si se proporciona)
 * 3. Icono específico del segmento (meta.icon)
 * 4. Fallback por defecto ('folder')
 *
 * El primer elemento siempre es "Inicio" con link a '/'
 */
function generateBreadcrumbs() {
  breadcrumbs.value = [
    { label: 'Inicio', to: '/', icon: 'home' },
    ...route.matched.slice(1).map((segment) => {
      const breadcrumb = segment.meta.breadcrumb ?? '';
      const label = breadcrumb
        ? imports.capitalizeWords(breadcrumb, true)
        : String(segment.name ?? '');
      const moduleIcon = UtilsIcons(String(segment.name ?? ''));
      return {
        label,
        to: segment.path,
        icon: moduleIcon || props.icon || segment.meta.icon || 'folder',
      };
    }),
  ];
}

/**
 * Hook del ciclo de vida: genera breadcrumbs al montar el componente
 */
onMounted(() => {
  generateBreadcrumbs();
});

/**
 * Watch que regenera los breadcrumbs cuando cambia la ruta
 * Reacciona a cambios en route.fullPath para cubrir todos los casos
 * (cambios de ruta, query params, hash, etc.)
 */
watch(
  () => route.fullPath,
  () => {
    generateBreadcrumbs();
  },
);
</script>

<style scoped>
.textBreadcrumbs {
  font-size: 0.8rem;
  font-weight: 500;
}
</style>
