# CUBAPEAJE — Sistema de Gestión de Peajes (`vialidad-peaje`)

Aplicación web de gestión administrativa para el control de peajes. Permite administrar **nomencladores** (provincia, municipio, organismo, banco, tipo de cuenta, moneda, vehículo, exento, comprobante, forma de pago), **entidades** (cuenta, estación, área de trabajo, punto de venta, terminal, operador, cliente, tramitador) y **almacén** (tarjeta blanca, tarjeta producida, proveedor y recepción de tarjeta blanca). Incluye autenticación JWT, tablas con selección múltiple, búsqueda y paginación en servidor, borrado múltiple, exportación a Excel/CSV/PDF, diálogos de alta/edición/baja/detalle, tema claro/oscuro y menú jerárquico dinámico.

> Estado: **migración a TypeScript completada (Fases 0–10)**. Todo `src/` está en TypeScript estricto, con tests unitarios, CI, roles/permisos, selección múltiple y documentación actualizada.

---

## 1. Stack tecnológico

| Capa | Tecnología | Versión |
|---|---|---|
| Framework UI | Quasar Framework (Vue 3, Composition API) | `^2.16.0` |
| Runtime UI | Vue | `^3.5.22` |
| CLI / Bundler | `@quasar/app-vite` (Vite) | `^2.1.0` |
| Estado global | Pinia | `^3.0.1` |
| Router | Vue Router (modo `hash`) | `^5.0.0` |
| HTTP | Axios | `^1.2.1` |
| Exportación | `xlsx`, `jspdf`, `jspdf-autotable` | `^0.18.5`, `^4.2.1`, `^5.0.8` |
| Lenguaje | TypeScript estricto | `^5.9.2` |
| Lint / Formato | ESLint 9 (flat config) + Prettier 3 | `^9.14.0`, `^3.3.3` |
| Tipado Vue | `vue-tsc` | `^3.0.7` |
| Tests | Vitest + Vue Test Utils + jsdom | `^4.1.12`, `^2.6.0`, `^31.3.0` |
| Entorno | Node `^20`–`^28` (probado en `v24.18.0`), npm `>= 6.13.4` | — |

**Iconos:** Material Icons, Bootstrap Icons, Roboto Font.
**Plugins Quasar activos:** `Dark`, `Notify`.
**Boot files:** `axios`, `notify`.
**Modo de historial:** `hash` (`vueRouterMode: 'hash'` en `quasar.config.ts`).

---

## 2. Estructura principal

```
.
├── quasar.config.ts            # Configuración Quasar (boot, css, alias, build, ts strict)
├── vitest.config.ts            # Vitest + plugin-vue, entorno jsdom, alias
├── tsconfig.json               # Extiende .quasar/tsconfig.json; strict y noUnused* activos
├── eslint.config.js            # ESLint flat config (JS, TS, Vue, Prettier)
├── .github/workflows/ci.yml    # CI: lint, typecheck, test y build
├── .env.example                # Variables de entorno de ejemplo
├── public/
└── src/
    ├── App.vue
    ├── boot/               # axios.ts (instancia única con token/refresh), notify.ts
    ├── components/
    │   ├── PrincipalNavLeft.vue
    │   └── shared/
    │       ├── table/TableGeneric.vue
    │       ├── skeleton/SkeletonTable.vue
    │       ├── DialogDetails.vue
    │       └── dialogsDelete/DeleteGeneric.vue
    ├── composables/        # useServerTable, useTabsManager, useTableExport, useTheme
    ├── config/             # navigation.ts, apiEndpoints.ts, ui.ts, detailsConfig.ts, *Tabs.ts
    ├── css/                # app.scss (tokens --app-*), custom.css, quasar.variables.scss
    ├── layouts/            # MainLayout.vue, AuthLayout.vue, MenuItems.vue, TreeItems.vue
    ├── pages/              # LoginPage, IndexPage, PageAyuda, PageConfiguracion, ErrorNotFound
    │   └── manage/         # nomenclator/, entity/, store/, tabs/TabsManager.vue, breadcrumbs/
    ├── router/             # index.ts (guard de auth y roles), routes.ts, routeLoading.ts
    ├── services/
    │   ├── auth.service.ts
    │   ├── createCrudService.ts
    │   ├── manage/         # servicios CRUD por entidad y deleteResource.service.ts
    │   └── nomenclador/    # catalogo.service.ts
    ├── stores/             # auth.ts (sesión y roles), index.ts
    ├── types/              # tipos de dominio, auth, navigation, menu, tabs, table
    └── utils/              # strings.ts, imports.ts, utilsIcons.ts, permissions.ts,
                            # validaciones, notificaciones, utilsRoutes, tokenStorage, etc.
```

### Aliases configurados (`quasar.config.ts`)

| Alias | Apunta a |
|---|---|
| `src` | `src/` |
| `utils` | `src/utils/` |
| `composables` | `src/composables/` |
| `layouts` | `src/layouts/` |
| `components` | `src/components/` |
| `viewsManage` | `src/pages/manage/` |

---

## 3. Instalación, scripts y calidad

### Requisitos

- Node.js 20 o superior (probado con `v24.18.0`).
- npm 6.13.4+ (o pnpm 10+, yarn 1.21+ según `engines`).

### Puesta en marcha

```bash
npm install
cp .env.example .env   # define VITE_API_URL
npm run dev
```

### Scripts (`package.json`)

| Script | Comando | Uso |
|---|---|---|
| `dev` | `quasar dev` | Servidor de desarrollo |
| `build` | `quasar build` | Build de producción en `dist/` |
| `lint` | `eslint "src/**/*.{js,ts,vue}"` | ESLint; 0 errores. `no-explicit-any` queda como aviso |
| `typecheck` | `vue-tsc --noEmit` | TypeScript estricto |
| `test` | `vitest run` | Pruebas unitarias con Vitest |

### Tests y CI

- `vitest.config.ts` configura `@vitejs/plugin-vue`, alias y entorno `jsdom`.
- Specs junto al módulo (`*.spec.ts`): `createCrudService`, `useServerTable`, `deleteResource`, store `auth`, `hasAnyRole` y estado de selección de pestañas.
- CI (`.github/workflows/ci.yml`): en push a `main`/`master`/`develop` y en pull requests ejecuta `npm ci`, lint, typecheck, tests y build.

### Variables de entorno

| Variable | Obligatoria | Descripción | Ejemplo |
|---|---|---|---|
| `VITE_API_URL` | Sí | URL base de la API REST (Axios `baseURL`) | `https://api.ejemplo.com` |

Se lee en `src/boot/axios.ts`. `.env` está en `.gitignore` y no se versiona; usa `.env.example` como plantilla.

---

## 4. Convenciones y arquitectura

- **TypeScript estricto:** `strict`, `noUnusedLocals` y `noUnusedParameters` activos. Componentes con `<script setup lang="ts">` y Composition API.
- **Nombres:** componentes y vistas `.vue` en PascalCase; módulos `.ts` y carpetas en camelCase. Prettier: comillas simples, ancho 100, 2 espacios.
- **HTTP:** una sola instancia `api` en `src/boot/axios.ts` (token y refresh automáticos). Los componentes no llaman a `api` directo: usan servicios en `src/services/<dominio>/`.
- **CRUD:** `createCrudService<T, P, Q>` centraliza `list` (paginado con `search`, `page`, `limit`), `create`, `update` (PATCH), `remove` y `exists`.
- **Tablas:** `TableGeneric.vue` + `useServerTable` (selección múltiple, búsqueda con debounce, paginación en servidor, `getAllRows` para exportar); `SkeletonTable` durante la carga. Sin selección se bloquean Editar, Eliminar y Detalles; con una fila se habilitan; con dos o más solo Eliminar (y Exportar, que descarga todos los registros del filtro). El borrado múltiple se confirma en `DeleteGeneric` y se ejecuta con `deleteManyResources`.
- **Pestañas:** `TabsManager.vue` + configuración en `src/config/nomenclatorTabs.ts`, `entityTabs.ts` y `storeTabs.ts`; la lógica común vive en `useTabsManager`.
- **Navegación:** `src/config/navigation.ts` es la fuente única del menú y de las rutas de gestión (`getMenuItems`, `getModuleRoutes`). Añadir un módulo = nodo en `navigation.ts` + entrada en el `*Tabs.ts` del dominio.
- **Roles:** `AuthUser.roles?: string[]`, `NavigationNode.roles`, `RouteMeta.roles`, `hasAnyRole` (`src/utils/permissions.ts`) y getters `roles`, `hasRole`, `hasAnyRole` en el store `auth`. El guard carga `userInfo` una vez y bloquea rutas sin rol; `getMenuItems(authStore.roles)` filtra el menú. Sin roles configurados no cambia el comportamiento; el backend debe enviar `roles` en `userInfo`.
- **Textos y configuración:** `STRINGS` (`src/utils/strings.ts`), URLs en `API_ENDPOINTS` (`src/config/apiEndpoints.ts`), constantes en `UI` (`src/config/ui.ts`). No escribas literales nuevos si existe una clave.
- **Colores y tema:** tokens CSS en `src/css/app.scss` (`--app-primary`, `--app-secondary`, superficies, texto, menú, tablas, barras, skeleton, login) y clases `.first-color`, `.second-color`, `.app-toolbar`, `.app-table-header`, `.app-surface-alt`, `.app-drawer`. Cambia un color editando solo los tokens.
- **Iconos de módulos:** fuente única en `src/utils/utilsIcons.ts` (`MODULE_ICONS`, `UI_ICONS`, `UtilsIcons()`); alimenta menú, rutas y breadcrumbs.
- **Notificaciones:** `useNotify()` (`notify_error`, `notify_success`, `notify_warning`).
- **Formularios:** `q-input` con `:rules` desde `validacionesGenerales` / `expRegulares`; los diálogos exponen `getUpDialogAdd` / `getUpDialogEdit` y emiten `ActualizarTabla`.
- **Tests:** `*.spec.ts` junto al módulo; importa de `vitest`; mockea `src/boot/axios` y notificaciones; no hay plugin de Quasar en Vitest.

---

## 5. Flujo de autenticación y navegación

1. `LoginPage.vue` llama a `AuthService.login(username, password)`.
2. `useAuthStore().login(access_token, refresh_token)` guarda tokens en `localStorage`.
3. En cada navegación, el guard de `router/index.ts` ejecuta `checkAuth()`; si la ruta exige auth, redirige a `/login` sin sesión. Si falta el usuario, llama a `AuthService.userInfo()` y guarda `roles`.
4. El guard comprueba `meta.roles` con `authStore.hasAnyRole`; sin rol redirige a `/`.
5. El interceptor de `src/boot/axios.ts` añade `Authorization: Bearer <access_token>`; ante `401` intenta `AuthService.refreshToken()` una vez y repite la petición; si falla, hace `logout()`.
6. `MainLayout.vue` pide `userInfo` como respaldo si el guard no lo cargó y genera el menú con `getMenuItems(authStore.roles)`.
7. Al cerrar sesión se limpian tokens y usuario y se redirige a `/login`.

---

## 6. Documentación relacionada

- `AGENT_CONTEXT.md`: estado actual, bitácora, reglas de oro y deuda técnica.
- `FASES_MIGRACION.md`: fases 0–9 y próximos pasos sugeridos.
- `ONBOARDING.md`: protocolo de incorporación para agentes y desarrolladores.
- `BEST_PRACTICES_AND_TS_MIGRATION.md`: guía de escalabilidad y patrones.
