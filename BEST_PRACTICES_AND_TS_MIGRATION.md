# Mejores Prácticas y Plan de Migración a TypeScript

Guía técnica para escalar CUBAPEAJE (`vialidad-peaje`) de forma sostenible y migrar de JavaScript a TypeScript sin detener el desarrollo.

---

# Sección A — Mejores prácticas para escalabilidad en Quasar

## A.1. Estructura por dominios (Feature-Driven Development)

Hoy el proyecto ya coloca cada entidad cerca de su página (`pages/manage/nomenclator/provincia/{add,table,update}`), pero la lógica de negocio queda repartida en `tabs/*.vue`, `utils/*` y `config/detailsConfig.js`. El objetivo es **una carpeta por dominio/feature que contenga todo lo suyo**:

```
src/
├── app/
│   ├── layouts/
│   ├── router/
│   └── stores/               # Solo estado transversal (auth, ui)
├── components/               # Solo componentes compartidos sin dominio
│   └── ui/                   # BaseTable, AppDialog, AppButton...
├── composables/              # Composables compartidos (useApi, useTableExport, useNotify)
├── services/
│   └── http.ts               # Instancia Axios + interceptores + helpers
└── features/
    ├── nomenclators/
    │   ├── components/       # TableProvincia, AddProvincia, UpdateProvincia...
    │   ├── composables/      # useProvinciaTable, useProvinciaForm
    │   ├── services/         # provincia.service.ts
    │   ├── types/            # provincia.types.ts (Provincia, CreateProvinciaDto...)
    │   ├── stores/           # provincia.store.ts (si hay estado compartido)
    │   ├── config/           # columnas, campos de detalle, icono, url
    │   ├── routes.ts         # rutas del dominio
    │   └── views/NomenclatorPage.vue
    ├── entities/
    ├── warehouse/
    └── auth/
        ├── components/LoginForm.vue
        ├── services/auth.service.ts
        ├── stores/auth.store.ts
        └── types/auth.types.ts
```

Regla práctica para decidir dónde va un archivo:

1. ¿Lo usa más de un dominio y no conoce reglas de negocio? → `src/components`, `src/composables` o `src/utils`.
2. ¿Es una entidad, pantalla o flujo de un dominio? → `src/features/<dominio>`.
3. ¿Es configuración de rutas/estado global? → `src/app`.

Ventajas para este proyecto:

- `detailsConfig.js`, `UtilsDelete.js`, `UtilsIcons.js`, `import_files_*.js` y el mapa `API_URL_MAP` de `DeleteGeneric.vue` son **una sola entidad descriptiva**. Se sustituyen por `src/features/<dominio>/<entidad>/config.ts`:

```ts
// src/features/nomenclators/provincia/config.ts
import type { EntityConfig } from 'src/shared/entity.types';

export const provinciaEntity: EntityConfig<Provincia> = {
  key: 'provincia',
  label: 'Provincia',
  labelField: 'nombre',
  icon: 'bi-geo-alt-fill',
  endpoint: '/provincias',
  columns: [
    { name: 'nombre', label: 'Nombre', field: 'nombre', align: 'left', sortable: true },
    { name: 'codigo', label: 'Código', field: 'codigo', align: 'left', sortable: true },
  ],
  detailFields: [
    { key: 'nombre', label: 'NOMBRE' },
    { key: 'codigo', label: 'CÓDIGO' },
  ],
};
```

Con un registro `src/features/registry.ts` se generan tablas, diálogos, borrado, detalle y exportación sin añadir `switch` nuevos.

## A.2. Capa de servicios HTTP y manejo de errores

Problemas actuales:

- `useApi.js` (sin tipos) y `boot/api.js` (sin token) conviven con `boot/axios.ts`.
- Los componentes construyen URLs con `STRINGS.urlApi*` y leen `data?.data`.
- El manejo de errores es distinto en cada componente: a veces `notify_error`, a veces solo `console.error`.

Diseño recomendado:

```ts
// src/services/http.ts
import { api } from 'src/boot/axios';

export interface ApiResponse<T> {
  data: T;
  message?: string;
}

export interface ApiError {
  status: number | null;
  message: string;
  raw?: unknown;
}

export function normalizeError(error: unknown): ApiError {
  if (typeof error === 'object' && error !== null && 'response' in error) {
    const e = error as { response?: { status?: number; data?: { message?: string } } };
    return {
      status: e.response?.status ?? null,
      message: e.response?.data?.message || 'Error de comunicación con el servidor',
      raw: error,
    };
  }
  return { status: null, message: error instanceof Error ? error.message : 'Error desconocido', raw: error };
}

export async function request<T>(fn: () => Promise<{ data: ApiResponse<T> }>): Promise<T> {
  try {
    const res = await fn();
    return res.data.data;
  } catch (error) {
    throw normalizeError(error);
  }
}

export { api };
```

```ts
// src/features/nomenclators/provincia/services/provincia.service.ts
import { api, request } from 'src/services/http';
import type { Provincia, ProvinciaPayload } from '../types/provincia.types';

export const ProvinciaService = {
  list: () => request<Provincia[]>(() => api.get('/provincias')),
  create: (payload: ProvinciaPayload) =>
    request<Provincia>(() => api.post('/provincias', payload)),
  update: (id: string, payload: ProvinciaPayload) =>
    request<Provincia>(() => api.patch(`/provincias/${id}`, payload)),
  remove: (id: string) => request<void>(() => api.delete(`/provincias/${id}`)),
};
```

Reglas de la capa de servicios:

- Un servicio por recurso; los componentes **no** importan `api` ni construyen URLs.
- El servicio devuelve datos tipados o lanza un error normalizado (`ApiError`).
- Una sola política de UI para errores: un composable `useAsyncAction` (o interceptor con `Notify`) muestra el mensaje y registra el error técnico.
- `useApi.js` se mantiene durante la transición como adaptador; los componentes nuevos usan servicios.
- No capturar errores para devolver `null` silencioso: la UI debe saber si falló.
- Para listados paginados/filtrados grandes, centralizar query params (`page`, `limit`, `search`, `sortBy`) en el servicio.
- El refresh de token ya está en el interceptor; no dupliques esa lógica en servicios.

## A.3. Reutilización: composables vs mixins

- **No usar mixins.** En Vue 3 con `<script setup>` los mixins ocultan el origen de los datos y no tipan bien. El proyecto ya usa composables; sigue así.
- Un composable encapsula **estado reactivo + lógica** y se nombra `useXxx`. Devuelve solo lo necesario.
- Una función utilitaria pura (sin reactividad) va en `utils`/`services`, no en un composable.

Patrón para eliminar la duplicación de las ~30 tablas:

```ts
// src/composables/useEntityTable.ts
import { ref, computed, type Ref } from 'vue';
import type { QTableColumn } from 'quasar';

export function useEntityTable<T extends { id: string }>(
  service: { list: () => Promise<T[]> },
  getColumns: () => QTableColumn<T>[],
) {
  const rows = ref<T[]>([]) as Ref<T[]>;
  const loading = ref(false);
  const search = ref('');

  const filteredRows = computed(() => {
    const term = search.value.trim().toLowerCase();
    if (!term) return rows.value;
    return rows.value.filter((row) =>
      Object.values(row as Record<string, unknown>).some((v) =>
        String(v ?? '').toLowerCase().includes(term),
      ),
    );
  });

  async function load() {
    loading.value = true;
    try {
      rows.value = await service.list();
    } finally {
      loading.value = false;
    }
  }

  return { rows, filteredRows, loading, search, columns: getColumns(), load };
}
```

Patrón para formularios de alta/edición (validación, guardar, cerrar, notificar):

```ts
// src/composables/useCrudDialog.ts
import { ref } from 'vue';
import { useQuasar } from 'quasar';

export function useCrudDialog<T>() {
  const $q = useQuasar();
  const visible = ref(false);
  const saving = ref(false);
  const editingId = ref<string | null>(null);

  function open(id: string | null = null) {
    editingId.value = id;
    visible.value = true;
  }

  async function submit(action: () => Promise<void>, successMessage: string) {
    saving.value = true;
    try {
      await action();
      $q.notify({ type: 'positive', message: successMessage });
      visible.value = false;
    } catch (error) {
      $q.notify({ type: 'negative', message: (error as Error).message || 'Error al guardar' });
    } finally {
      saving.value = false;
    }
  }

  return { visible, saving, editingId, open, close: () => (visible.value = false), submit };
}
```

Criterio de decisión:

| Necesidad | Solución |
|---|---|
| Lógica repetida en varios componentes de un dominio | `features/<dominio>/composables/useXxx.ts` |
| Lógica transversal sin dominio (API, export, notificación) | `src/composables` |
| Cálculo puro reutilizable | `src/utils` o `src/shared` |
| Estado compartido entre pantallas | Pinia store por dominio |
| UI repetida (tabla, diálogo, campo) | Componente compartido en `src/components` |

Evita el "composable dios" con 20 retornos; divídelo por responsabilidad.

## A.4. Temas y diseño responsivo en Quasar

Estado actual:

- Colores fijos (`#04499c`, `first-color`, `second-color`) en `custom.css` y `TableGeneric.vue`.
- Formularios con columnas fijas `col-5` (se rompen en móvil).
- `TableGeneric` con altura fija `395px` y `DialogDetails` con `maxWidth: '35vw'`.
- Idioma de Quasar sin configurar (por defecto `en-US`; los textos propios están en español).

Recomendaciones:

1. **Centralizar el tema** en `src/css/quasar.variables.scss` y exponerlo como variables CSS:

```scss
// src/css/quasar.variables.scss
$primary: #04499c;
$secondary: #1565c0;
$positive: #21ba45;
$negative: #c10015;

:root {
  --app-primary: #{$primary};
  --app-header-height: 56px;
}
```

```scss
// src/css/app.scss
.text-primary-app { color: var(--app-primary); }
.bg-primary-app { background-color: var(--app-primary); }
```

2. **Modo oscuro** (cuando se pida) con `Dark.set(true)` o `useQuasar().dark` y variables semánticas; no dupliques reglas por componente.
3. **Responsive real:**
   - Inputs: `col-12 col-sm-5` en lugar de `col-5`.
   - Tablas: envolver `TableGeneric` en `q-responsive` o usar `max-height` con `vh` en vez de `395px`; en pantallas pequeñas activar `flat` + `bordered` sin scroll horizontal forzado.
   - Diálogos: `:style="{ width: '100%', maxWidth: '600px' }"` en lugar de `maxWidth: '35vw'`.
   - Usar breakpoints de Quasar (`$q.screen.lt.md`) solo cuando CSS no alcance.
4. **Clases utilitarias de Quasar antes que CSS propio:** `q-pa-*`, `q-gutter-*`, `flex`, `text-*`, `ellipsis`.
5. **Evitar estilos globales nuevos en `custom.css`** sin prefijo; usar `<style scoped>` en componentes y SCSS anidado como ya se hace.
6. **Iconos:** una fuente principal (Bootstrap Icons ya se usa para entidades) y no mezclar `'folder'`, `'location_city'` (Material) con `bi-*` en la misma lista sin motivo.
7. **Carga:** los 3 tabs importan decenas de diálogos de forma estática. Usar `defineAsyncComponent` para diálogos de alta/edición reduce el bundle inicial de cada módulo.

---

# Sección B — Plan de migración a TypeScript (paso a paso)

## B.1. Configuración inicial

El proyecto ya tiene TypeScript instalado (`typescript`, `vue-tsc`), `quasar.config.ts` y `tsconfig.json`. Ajusta lo siguiente.

### `quasar.config.ts`

```ts
build: {
  typescript: {
    strict: true,      // activar al final de la Fase 4; durante la transición puede quedar en false
    vueShim: true,
    // extendTsConfig (tsConfig) {},
  },
  // ...
  vitePlugins: [
    ['vite-plugin-checker', {
      vueTsc: true,
      eslint: {
        lintCommand: 'eslint "./src/**/*.{ts,js,mjs,cjs,vue}"', // sin -c ni --ext
        useFlatConfig: true,
      },
    }, { server: false }],
  ],
}
```

Notas:

- El `lintCommand` actual usa `eslint -c ./eslint.config.js "./src*/**/*..."`: el patrón `src*` es incorrecto y el flag `-c` no hace falta con flat config. Corrígelo a `./src/**/*`.
- `eslint.config.js` ya usa `defineConfigWithVueTs` y `vueTsConfigs.recommendedTypeChecked`. El `package.json` debe tener un script de chequeo de tipos:

```json
"scripts": {
  "dev": "quasar dev",
  "build": "quasar build",
  "lint": "eslint \"./src/**/*.{js,ts,vue}\"",
  "format": "prettier --write \"src/**/*.{js,ts,vue,scss,css}\"",
  "type-check": "vue-tsc --noEmit"
}
```

### `tsconfig.json`

```json
{
  "extends": "./.quasar/tsconfig.json",
  "compilerOptions": {
    "target": "ESNext",
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "allowJs": true,
    "checkJs": false,
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "esModuleInterop": true,
    "jsx": "preserve",
    "sourceMap": true,
    "lib": ["ESNext", "DOM"],
    "types": ["vite/client", "node", "quasar"]
  },
  "include": ["src/**/*.ts", "src/**/*.d.ts", "src/**/*.vue", "src/**/*.js"],
  "exclude": ["./dist", "./.quasar", "./node_modules", "./src-cordova"]
}
```

Durante la transición: `strict: false`, `noImplicitAny: false`, `strictNullChecks: false`. Al final, activarlos y corregir los errores que aparezcan. `allowJs: true` permite que `.js` y `.ts` convivan.

### `src/env.d.ts`

```ts
/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

declare namespace NodeJS {
  interface ProcessEnv {
    NODE_ENV: string;
    VUE_ROUTER_MODE: 'hash' | 'history' | 'abstract' | undefined;
    VUE_ROUTER_BASE: string | undefined;
  }
}
```

Con esto `import.meta.env.VITE_API_URL` deja de necesitar `as string` en `src/boot/axios.ts`:

```ts
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});
```

## B.2. Estrategia de migración incremental

Principio: **de dentro hacia fuera** y **sin romper la app**. Cada paso debe compilar, pasar lint y probarse en `npm run dev`.

### Fase 0 — Red de seguridad (1–2 días)

- Crear rama `chore/ts-migration`.
- Añadir scripts `type-check` y `format`; corregir `lint`.
- Añadir `strict: true` solo cuando la Fase 4 lo permita; por ahora deja `strict: false` y ejecuta `vue-tsc --noEmit` para tener una línea base de errores.
- (Recomendado) Configurar Vitest con un smoke test por módulo crítico antes de tocar lógica.

### Fase 1 — Tipos base y capa HTTP (2–4 días)

1. Crear `src/shared/types/api.types.ts` (`ApiResponse<T>`, `ApiError`, `PaginationQuery`, `SelectOption<T>`).
2. Crear `src/services/http.ts` con `request<T>` y `normalizeError`.
3. Migrar `src/composables/useApi.js` → `useApi.ts` tipado:

```ts
// src/composables/useApi.ts
import { api } from 'src/boot/axios';
import type { AxiosRequestConfig } from 'axios';

export interface ApiResult<T> {
  data: T | null;
  error: unknown | null;
}

export function useApi() {
  async function fetchData<T = unknown>(endpoint: string, config?: AxiosRequestConfig): Promise<ApiResult<T>> {
    try {
      const response = await api.get<T>(endpoint, config);
      return { data: response.data, error: null };
    } catch (error) {
      console.error('Error fetching data:', error);
      return { data: null, error };
    }
  }
  // postData<T>, putData<T>, patchData<T>, deleteData<T> con la misma firma
  return { fetchData /* ... */ };
}
```

4. Eliminar `src/boot/api.js` y mover sus 5 funciones de `utils/imports.js` a servicios tipados (moneda, banco, tipo de cuenta).
5. Renombrar `useTableExport.js` → `useTableExport.ts` y tipar `data`, `columns` (`QTableColumn<T>[]`) y el retorno (`Promise<{ success: boolean; filename?: string; error?: string }>`).

Checkpoint: `npx vue-tsc --noEmit` sin errores nuevos; probar login y una tabla.

### Fase 2 — Stores de Pinia y Router (2–3 días)

1. Migrar `stores/auth.ts` a un tipo `AuthUser` en `src/features/auth/types.ts` y persistencia en un helper `tokenStorage`.

```ts
// src/features/auth/types.ts
export interface AuthUser {
  id: number;
  name: string;
  username: string;
}

export interface LoginResponse {
  access_token: string;
  refresh_token: string;
}
```

```ts
// src/stores/auth.ts
import { defineStore } from 'pinia';
import type { AuthUser, LoginResponse } from 'src/features/auth/types';

interface AuthState {
  isAuthenticated: boolean;
  user: AuthUser | null;
  accessToken: string | null;
  refreshToken: string | null;
}

export const useAuthStore = defineStore('auth', {
  state: (): AuthState => ({
    isAuthenticated: false,
    user: null,
    accessToken: null,
    refreshToken: null,
  }),
  getters: {
    isLoggedIn: (state): boolean => state.isAuthenticated && state.accessToken !== null,
  },
  actions: {
    login(tokens: LoginResponse) {
      this.isAuthenticated = true;
      this.accessToken = tokens.access_token;
      this.refreshToken = tokens.refresh_token;
      localStorage.setItem('access_token', tokens.access_token);
      localStorage.setItem('refresh_token', tokens.refresh_token);
    },
    setUser(user: AuthUser) {
      this.user = user;
    },
    logout() {
      this.$reset();
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
    },
    checkAuth() {
      const access = localStorage.getItem('access_token');
      const refresh = localStorage.getItem('refresh_token');
      this.isAuthenticated = Boolean(access && refresh);
      this.accessToken = access;
      this.refreshToken = refresh;
    },
  },
});
```

2. Tipar `AuthService` con `LoginResponse`, `AuthUser`, `ChangePasswordPayload`.
3. Tipar `router/routes.ts` con `RouteMeta`:

```ts
// src/router/types.d.ts
import 'vue-router';

declare module 'vue-router' {
  interface RouteMeta {
    requiresAuth?: boolean;
    requiresGuest?: boolean;
    breadcrumb?: string;
    icon?: string;
    roles?: string[];
  }
}
```

4. Unificar las 26 rutas repetidas en un generador o ruta dinámica por dominio (opcional pero recomendado).
5. Migrar `stores/example-store.ts`, `boot/notify.js`, `utils/notify/notify.js` y `utils/utils_routs/utils_routs.js` a `.ts`.

Checkpoint: login, logout, refresh de token y guards funcionando.

### Fase 3 — Servicios y configuración de dominio (3–5 días)

1. Crear `types` por entidad (`Provincia`, `Municipio`, …) y servicios con `list/create/update/remove`. Empezar por `provincia` como piloto y validar el patrón.
2. Migrar `config/detailsConfig.js` → `config/detailsConfig.ts` con interfaz `DetailField<T>` y `EntityDetailsConfig<T>`.
3. Migrar `UtilsDelete.js`, `UtilsIcons.js`, `validaciones_generales.js`, `expresiones_regulares.js` → `.ts`. Para reglas de Quasar usar `type ValidationRule` de `quasar`:

```ts
import type { ValidationRule } from 'quasar';
import { expRegulares } from './expresiones_regulares';
import { STRINGS } from './string';

export const rulesOnlyNumbers: ValidationRule[] = [
  (val: string | number | null) => `${val ?? ''}` !== '' || STRINGS.inputEmpty,
  (val: string | number | null) => expRegulares.onlyNumber.test(String(val ?? '')) || STRINGS.onlyNumbers,
];
```

4. Decidir qué hacer con `STRINGS`: renombrar a `src/constants/strings.ts` con `as const` y separar `API_ENDPOINTS` (o dejar `string.js` como está durante la migración para reducir el diff).

Checkpoint: una entidad completa (provincia) usando servicio tipado, sin `useApi` directo.

### Fase 4 — Componentes Vue (progresiva, por módulo)

Orden recomendado:

1. Componentes compartidos: `TableGeneric.vue`, `DialogDetails.vue`, `DeleteGeneric.vue`, `autoBreadcrumbs.vue`.
2. Un módulo piloto completo (nomenclator/provincia: table, add, update, tab del módulo).
3. Resto de nomencladores → entidades → almacén.
4. Layouts (`MainLayout.vue` ya es TS; migrar `MenuItems.vue`, `treeItems.vue`, `PrincipalNavLeft.vue`).
5. Páginas auxiliares y de ejemplo; borrar restos de plantilla.

Pasos por componente:

- Añadir `lang="ts"` a `<script setup>`.
- Tipar `defineProps`/`defineEmits` con genéricos:

```ts
const props = defineProps<{ title: string; loading: boolean }>();
const emit = defineEmits<{ seleccionado: [row: Provincia | null]; onBlockTabs: [blocked: boolean] }>();
```

- Tipar refs (`ref<Provincia | null>(null)`), columnas (`QTableColumn<Provincia>[]`), `defineExpose`.
- Sustituir llamadas `useApi` por el servicio del dominio.
- Extraer lógica repetida a composables cuando aparezca por segunda vez.
- Probar manualmente la pantalla.

Regla de PR: un módulo/entidad por PR; no mezclar migración con cambios funcionales.

### Fase 5 — Endurecimiento final

1. Poner `strict: true`, `noImplicitAny: true`, `strictNullChecks: true`, `noUnusedLocals: true` en `tsconfig.json` y `quasar.config.ts`; corregir errores.
2. Reactivar reglas ESLint desactivadas en `eslint.config.js` de forma gradual (`@typescript-eslint/no-explicit-any` como `warn`, luego `error`; `no-floating-promises` como `error`).
3. Eliminar `.eslintrc.js` (legado).
4. `npm run lint && npm run type-check && npm run build` en CI.

Duración orientativa: 3–5 semanas para una persona a tiempo parcial; las fases 1–3 desbloquean la mayor parte del valor.

## B.3. Ejemplos de código de referencia

### Componente Vue 3 con `<script setup lang="ts">`

```vue
<template>
  <div class="q-px-md">
    <div class="flex justify-end q-mb-sm">
      <autoBreadcrumbs :icon="icon" />
    </div>

    <div v-if="loading" class="flex flex-center" style="height: 300px">
      <q-spinner size="50px" color="primary" />
    </div>

    <q-table
      v-else
      :rows="filteredRows"
      :columns="columns"
      row-key="id"
      selection="single"
      v-model:selected="selectedRows"
      :title="title"
      dense
      flat
      bordered
      @update:selected="onSelected"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import type { QTableColumn } from 'quasar';
import autoBreadcrumbs from 'src/pages/manage/breadcrumbs/autoBreadcrumbs.vue';
import type { Provincia } from 'src/features/nomenclators/provincia/types/provincia.types';

interface Props {
  title: string;
  icon?: string;
  loading?: boolean;
  rows: Provincia[];
  searchTerm?: string;
}

const props = withDefaults(defineProps<Props>(), {
  icon: 'bi-geo-alt-fill',
  loading: false,
  searchTerm: '',
});

const emit = defineEmits<{
  selected: [row: Provincia | null];
}>();

const columns: QTableColumn<Provincia>[] = [
  { name: 'nombre', label: 'Nombre', field: 'nombre', align: 'left', sortable: true },
  { name: 'codigo', label: 'Código', field: 'codigo', align: 'left', sortable: true },
];

const selectedRows = ref<Provincia[]>([]);

const filteredRows = computed<Provincia[]>(() => {
  const term = props.searchTerm.trim().toLowerCase();
  if (!term) return props.rows;
  return props.rows.filter(
    (row) =>
      row.nombre.toLowerCase().includes(term) || String(row.codigo).toLowerCase().includes(term),
  );
});

function onSelected(rows: Provincia[]) {
  emit('selected', rows[0] ?? null);
}
</script>
```

### Store de Pinia tipado

```ts
// src/features/nomenclators/provincia/stores/provincia.store.ts
import { defineStore } from 'pinia';
import { ProvinciaService } from '../services/provincia.service';
import type { Provincia } from '../types/provincia.types';

interface ProvinciaState {
  items: Provincia[];
  loading: boolean;
  error: string | null;
}

export const useProvinciaStore = defineStore('provincia', {
  state: (): ProvinciaState => ({
    items: [],
    loading: false,
    error: null,
  }),

  getters: {
    total: (state): number => state.items.length,
    byId: (state) => {
      return (id: string): Provincia | undefined => state.items.find((item) => item.id === id);
    },
  },

  actions: {
    async fetchAll() {
      this.loading = true;
      this.error = null;
      try {
        this.items = await ProvinciaService.list();
      } catch (error) {
        this.error = (error as Error).message;
        throw error;
      } finally {
        this.loading = false;
      }
    },

    async remove(id: string) {
      await ProvinciaService.remove(id);
      this.items = this.items.filter((item) => item.id !== id);
    },
  },
});
```

Alternativa con *setup store* (más cercana a los composables):

```ts
export const useProvinciaStore = defineStore('provincia', () => {
  const items = ref<Provincia[]>([]);
  const loading = ref(false);
  const total = computed(() => items.value.length);

  async function fetchAll() {
    loading.value = true;
    try {
      items.value = await ProvinciaService.list();
    } finally {
      loading.value = false;
    }
  }

  return { items, loading, total, fetchAll };
});
```

### Interfaz de respuesta de API y tipos de entidad

```ts
// src/shared/types/api.types.ts
export interface ApiResponse<T> {
  data: T;
  message?: string;
}

export interface ApiError {
  status: number | null;
  message: string;
  raw?: unknown;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
}

export interface SelectOption<T = string> {
  label: string;
  value: T;
}
```

```ts
// src/features/nomenclators/provincia/types/provincia.types.ts
export interface Provincia {
  id: string;
  nombre: string;
  codigo: number;
}

export type ProvinciaPayload = Omit<Provincia, 'id'>;
export type ProvinciaUpdatePayload = Partial<ProvinciaPayload>;
```

```ts
// src/components/shared/table/TableGeneric.vue — props tipadas genéricas (alternativa)
// Vue 3.3+ admite genéricos en <script setup lang="ts" generic="T extends Record<string, unknown>">
defineProps<{
  rows: T[];
  columns: QTableColumn<T>[];
  rowKey: keyof T & string;
}>();
```

## B.4. ESLint y Prettier con TypeScript

### `eslint.config.js` recomendado

El archivo actual ya tiene la base correcta (`defineConfigWithVueTs`, `vueTsConfigs.recommendedTypeChecked`). Limpieza recomendada:

```js
import js from '@eslint/js';
import globals from 'globals';
import pluginVue from 'eslint-plugin-vue';
import pluginQuasar from '@quasar/app-vite/eslint';
import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript';
import prettierSkipFormatting from '@vue/eslint-config-prettier/skip-formatting';

export default defineConfigWithVueTs(
  {
    ignores: ['dist/**', '.quasar/**', 'node_modules/**', 'src-cordova/**'],
  },
  pluginQuasar.configs.recommended(),
  js.configs.recommended,
  pluginVue.configs['flat/essential'],
  vueTsConfigs.recommendedTypeChecked,
  {
    files: ['**/*.ts', '**/*.vue'],
    languageOptions: {
      parserOptions: {
        projectService: true,
        extraFileExtensions: ['.vue'],
      },
      globals: { ...globals.browser, ...globals.node },
    },
    rules: {
      '@typescript-eslint/consistent-type-imports': ['error', { prefer: 'type-imports' }],
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
      '@typescript-eslint/no-floating-promises': 'error',
      'vue/multi-word-component-names': 'off',
      'vue/block-lang': ['error', { script: { lang: 'ts' } }], // activar al final de la Fase 4
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      'no-debugger': 'error',
    },
  },
  {
    files: ['**/*.js'],
    rules: {
      // Permitir JS durante la transición; retirar este bloque al terminar
      '@typescript-eslint/no-unsafe-assignment': 'off',
      '@typescript-eslint/no-unsafe-member-access': 'off',
      '@typescript-eslint/no-unsafe-call': 'off',
      '@typescript-eslint/no-unsafe-argument': 'off',
      '@typescript-eslint/no-unsafe-return': 'off',
    },
  },
  prettierSkipFormatting,
);
```

Puntos clave:

- `projectService: true` (o `project: './tsconfig.json'`) es necesario para las reglas *type-checked*. Si el lint se vuelve muy lento, usa `projectService` y limita `files`.
- `consistent-type-imports` obliga a `import type { Provincia } ...`, que evita importar código innecesario al bundle.
- El bloque para `**/*.js` permite que los archivos aún no migrados no bloqueen el lint. Se elimina al final de la Fase 4.
- **Elimina `.eslintrc.js`**: ESLint 9 con flat config lo ignora; tenerlo confunde.
- El comentario `// 🚨 DESACTIVAR TODAS LAS REGLAS...` del archivo actual debe desaparecer: las reglas desactivadas se vuelven a activar de forma escalonada al migrar cada módulo.
- `vue/block-lang` se activa al final; mientras tanto, los componentes en JS deben estar excluidos o esta regla en `warn`.

### `.prettierrc.json`

```json
{
  "$schema": "https://json.schemastore.org/prettierrc",
  "singleQuote": true,
  "printWidth": 100,
  "semi": true,
  "trailingComma": "all",
  "endOfLine": "lf"
}
```

Notas:

- El código actual mezcla `;` (JS/TS) y sin `;` en algunas secciones. `semi: true` es coherente con la mayoría; si prefieres no usar punto y coma, cambia a `false` y formatea todo de una vez en un commit dedicado.
- Añadir `.vscode/settings.json` con `"editor.formatOnSave": true`, `"editor.defaultFormatter": "esbenp.prettier-vscode"` y `"eslint.useFlatConfig": true` (el repo ya tiene carpeta `.vscode`).
- Orden recomendado de scripts: `npm run format` antes de `npm run lint`; ambos antes de `npm run type-check` y `npm run build`.

### Criterios de aceptación de la migración

- [ ] `npm run lint` termina sin errores.
- [ ] `npm run type-check` termina sin errores con `strict: true`.
- [ ] `npm run build` compila.
- [ ] Ningún componente `.vue` usa `<script setup>` sin `lang="ts"`.
- [ ] Ningún archivo `.js` queda en `src/` salvo configuración justificada.
- [ ] Los componentes no importan `api` ni `useApi` directamente; usan servicios.
- [ ] Login, refresh de token, un CRUD completo por dominio y exportación fueron probados manualmente.
