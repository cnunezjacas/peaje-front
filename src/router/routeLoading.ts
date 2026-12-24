import { ref } from 'vue';

/**
 * Estado de navegación del router (carga diferida de rutas).
 * Lo activan `beforeEach` y lo limpian `afterEach` y `onError` en `src/router/index.ts`.
 */
export const isRouteLoading = ref(false);
