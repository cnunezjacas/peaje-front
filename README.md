# CUBAPEAJE — Sistema de Gestión de Peajes (`vialidad-peaje`)

Aplicación web de gestión administrativa para el control de peajes. Permite administrar **nomencladores** (provincia, municipio, organismo, banco, tipo de cuenta, moneda, vehículo, exento, comprobante, forma de pago), **entidades** (cuenta, estación, área de trabajo, punto de venta, terminal, operador, cliente, tramitador) y **almacén** (tarjetas blanca y producida, proveedor, recepciones y salidas). Incluye autenticación con JWT (access + refresh token), tablas con búsqueda, exportación a Excel/CSV/PDF, diálogos de alta/edición/eliminación/detalle y menú jerárquico dinámico.

> Estado actual: **migración parcial a TypeScript**. La app funciona en JavaScript (Vue 3 `<script setup>` sin `lang="ts"`) con TypeScript ya habilitado en la infraestructura (Quasar CLI, ESLint, Pinia y router).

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
| Lenguaje | JavaScript (mayoría) + TypeScript parcial | TS `^5.9.2` |
| Lint / Formato | ESLint 9 (flat config) + Prettier 3 | `^9.14.0`, `^3.3.3` |
| Tipado Vue | `vue-tsc` | `^3.0.7` |
| Entorno | Node `^20`–`^28` (probado en `v24.18.0`), npm `>= 6.13.4` | — |

**Iconos:** Material Icons, Bootstrap Icons, Roboto Font.
**Plugins Quasar activos:** `Notify`.
**Boot files:** `axios`, `notify`.
**Modo de historial:** `hash` (`vueRouterMode: 'hash'` en `quasar.config.ts`).

---

## 2. Estructura de directorios

```
.
├── quasar.config.ts        # Configuración Quasar (boot, css, aliases, plugins, build, devServer)
├── tsconfig.json           # Extiende .quasar/tsconfig.json; strict desactivado, allowJs activo
├── eslint.config.js        # ESLint flat config (JS, TS, Vue, Prettier)
├── .eslintrc.js            # LEGADO: configuración antigua, no usada por ESLint 9
├── .prettierrc.json        # singleQuote: true, printWidth: 100
├── .env / .env.example     # Variables de entorno (VITE_API_URL)
├── public/                 # Recursos estáticos servidos tal cual (logo.svg, favicon, etc.)
└── src/
    ├── App.vue                      # Componente raíz
    ├── boot/
    │   ├── axios.ts                 # Instancia Axios CON interceptor de token y refresh (principal)
    │   ├── api.js                   # Instancia Axios antigua SIN interceptores (solo usada por utils/imports.js)
    │   └── notify.js                # Registra $notify global
    ├── components/
    │   ├── PrincipalNavLeft.vue     # Lista de navegación lateral (usa MenuItems)
    │   ├── EssentialLink.vue        # Ejemplo plantilla Quasar (no usado en producción)
    │   ├── ExampleComponent.vue     # Ejemplo plantilla Quasar (no usado en producción)
    │   └── shared/
    │       ├── table/TableGeneric.vue            # Tabla genérica (q-table + breadcrumbs + selección)
    │       ├── DialogDetails.vue                 # Diálogo de detalle con config dinámica
    │       └── dialogs_delete/DeleteGeneric.vue  # Diálogo y lógica de eliminación genérica
    ├── composables/
    │   ├── useApi.js                # Envoltorio de Axios: fetch/post/put/patch/delete con { data, error }
    │   └── useTableExport.js        # Exportación de tablas a Excel, CSV y PDF
    ├── config/
    │   └── detailsConfig.js         # Configuración de campos por entidad para DialogDetails
    ├── css/
    │   ├── app.scss                 # Estilos globales Quasar
    │   ├── custom.css               # Estilos personalizados (colores, clases utilitarias)
    │   └── quasar.variables.scss    # Variables SCSS de Quasar (tema)
    ├── layouts/
    │   ├── MainLayout.vue           # Layout autenticado: header, drawer, menú jerárquico, footer
    │   ├── AuthLayout.vue           # Layout público (login)
    │   ├── MenuItems.vue            # Item recursivo de menú (lateral)
    │   ├── treeItems.vue            # Árbol recursivo para dropdown superior
    │   └── PrincipalNavLeft.vue (en components/) # Ítem de navegación reutilizable
    ├── pages/
    │   ├── LoginPage.vue            # Login (authService + authStore)
    │   ├── IndexPage.vue            # Página de inicio
    │   ├── PageAyuda.vue            # Ayuda
    │   ├── PageConfiguracion.vue    # Configuración
    │   ├── ErrorNotFound.vue        # 404
    │   ├── utils/PhoneNumberInput.vue
    │   └── manage/                  # Dominio de gestión
    │       ├── breadcrumbs/autoBreadcrumbs.vue
    │       ├── tabs/                # Contenedores por módulo
    │       │   ├── TabsNomenclator.vue  # ~950 líneas: tabs + diálogos + acciones de nomencladores
    │       │   ├── TabsEntity.vue       # ~630 líneas: tabs + diálogos + acciones de entidades
    │       │   └── tabs_store.vue       # ~487 líneas: tabs + diálogos + acciones de almacén
    │       ├── nomenclator/
    │       │   ├── view/content_page.vue        # Página contenedora (tabs + spinner)
    │       │   └── <entidad>/{add,table,update}/ # provincia, municipio, organismo, banco,
    │       │                                       tipo_cuenta, moneda, vehiculo, exento,
    │       │                                       comprobante, fdp
    │       ├── entity/
    │       │   ├── view/content_page.vue
    │       │   ├── cuenta/{add,table,update}/
    │       │   ├── estacion/{add,table,update}/
    │       │   ├── tables/table_ADT.vue
    │       │   └── dialogs_insert/               # Diálogos de alta de entidades relacionadas
    │       └── store/
    │           ├── view/content_page.vue
    │           ├── tarjeta-blanca/{add,table,update}/
    │           ├── tarjeta-producida/{add,table,update}/
    │           ├── recepcion-tarjeta-blanca/{add,table}/
    │           ├── proveedor/{add,table,update}/
    │           └── dialogs_insert/
    ├── router/
    │   ├── index.ts                 # Creación del router + guard global de autenticación
    │   └── routes.ts                # Definición de rutas (públicas, protegidas, 404)
    ├── services/
    │   ├── auth.service.ts          # login, userInfo, changePassword, refreshToken
    │   └── manage/provincia.service.ts # Servicio TS de ejemplo (aún no usado por componentes)
    ├── stores/
    │   ├── index.ts                 # Creación de Pinia
    │   ├── auth.ts                  # Store de autenticación (token, user, login/logout/checkAuth)
    │   └── example-store.ts         # Store de ejemplo de la plantilla
    └── utils/
        ├── string.js                # ~400 líneas: TODOS los textos de UI, URLs de API y constantes
        ├── imports.js               # Helpers de datos (monedas, bancos, tipos de cuenta, texto)
        ├── UtilsDelete.js           # Campo visible por categoría para el diálogo de borrado
        ├── UtilsIcons.js            # Icono por categoría
        ├── FilesEntity.js           # Reexportación de componentes de entidad
        ├── import_files_nomenclador.js / import_files_store.js # Agrupadores de imports
        ├── validaciones_generales.js # Reglas `:rules` para q-input
        ├── expresiones_regulares.js  # Regex de validación
        ├── notify/notify.js         # notify_success / notify_error / notify_warning
        ├── utils_routs/utils_routs.js
        └── utils_axios/             # Helpers de API (CheckField, getNomenclator, etc.)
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

> Nota: el proyecto mezcla imports con alias (`utils/string.js`, `composables/useApi`) y con `src/...`. Mantén el estilo del archivo que edites.

---

## 3. Instalación y entorno

### Requisitos

- Node.js 20 o superior (probado con `v24.18.0`).
- npm 6.13.4+ (o pnpm 10+, yarn 1.21+ según `engines`).

### 1) Instalar dependencias

```bash
npm install
```

### 2) Configurar variables de entorno

Copia `.env.example` a `.env` y define la URL base de la API:

```bash
cp .env.example .env
```

### 3) Entorno de desarrollo

```bash
npm run dev
# equivalente a: quasar dev
```

Abre el navegador automáticamente (`devServer.open: true`). El router usa modo `hash` (`/#/`).

### 4) Lint

```bash
npm run lint
# eslint --ext .js,.ts,.vue ./src
```

### 5) Build de producción

```bash
npm run build
# equivalente a: quasar build
```

El resultado queda en `dist/`.

### Scripts disponibles (`package.json`)

| Script | Comando | Estado |
|---|---|---|
| `dev` | `quasar dev` | OK |
| `build` | `quasar build` | OK |
| `lint` | `eslint --ext .js,.ts,.vue ./src` | Ejecutado en la auditoría: sale con código 0 y sin avisos. `--ext` se ignora en flat config; el patrón explícito `eslint "src/**/*.{js,ts,vue}"` también pasa sin errores |
| `format` | — | **No existe** aunque el README anterior lo mencionaba; usar `npx prettier --write .` |
| `type-check` | — | **No existe**; usar `npx vue-tsc --noEmit` |

---

## 4. Variables de entorno

| Variable | Obligatoria | Descripción | Ejemplo |
|---|---|---|---|
| `VITE_API_URL` | Sí | URL base de la API REST (Axios `baseURL`) | `https://api.ejemplo.com` |

Se lee en `src/boot/axios.ts` y `src/boot/api.js` con `import.meta.env.VITE_API_URL`.

> `src/env.d.ts` solo declara `NODE_ENV`, `VUE_ROUTER_MODE` y `VUE_ROUTER_BASE`. No hay tipado de `ImportMetaEnv`. Añadirlo en la migración a TS.

---

## 5. Convenciones de código actuales

- **Vue 3 Composition API con `<script setup>`** en todos los componentes nuevos. Los `.vue` existentes usan JS (`<script setup>`), salvo 8 archivos ya en TS (`MainLayout.vue`, `AuthLayout.vue`, `LoginPage.vue`, `TableGeneric.vue`, `DialogDetails.vue`, `DeleteGeneric.vue`, `autoBreadcrumbs.vue`, etc.).
- **Indentación:** 2 espacios; comillas simples en JS/TS y en atributos HTML; ancho de línea 100 (Prettier).
- **Componentes:** PascalCase para archivos nuevos; algunos históricos usan snake_case (`dialog_add_cliente.vue`, `tabs_store.vue`, `table_ADT.vue`, `content_page.vue`). No renombrar sin actualizar imports.
- **Utilidades y composables:** `camelCase.js` / `useXxx.js`. Funciones auxiliares en `src/utils` se exportan como `default`, como objeto o como funciones nombradas; revisa cada archivo antes de importar.
- **Textos de UI:** centralizados en `STRINGS` (`src/utils/string.js`). No escribir literales nuevos si existe una clave; añade la clave a `STRINGS` si falta.
- **URLs de API:** también viven en `STRINGS` (`urlApiProvincia`, `urlApiMunicipio`, …).
- **Peticiones HTTP desde componentes:** usan `useApi()` (`src/composables/useApi.js`), que devuelve `{ data, error }` y no lanza excepciones. `data` suele ser la respuesta completa; los listados se leen como `data?.data || []`.
- **Notificaciones:** `useNotify()` (`notify_success`, `notify_error`, `notify_warning`) o `$q.notify` en componentes TS.
- **Diálogos de alta/edición:** exponen `getUpDialogAdd` / `getUpDialogEdit` con `defineExpose` y emiten `ActualizarTabla`.
- **Tablas:** cada entidad tiene su `TableXxx.vue` que envuelve `TableGeneric.vue`, filtra en un `computed` y expone `UpdateTable`, `EmptySelected`, `rows`, `filteredRows`, `columns`, `init`.
- **Tablas de datos:** usan `TableGeneric` (selección única, scroll virtual, spinner).
- **Formularios:** `q-input` con `:rules` desde `validaciones_generales`.
- **Tipados TS existentes:** interfaces `IProvincia` en `provincia.service.ts`; `auth.ts` usa `as` para tokens y usuario. `strict` está desactivado.
- **Comentarios:** en español, con bloques `/* ===== ... ===== */` y JSDoc en componentes compartidos.

---

## 6. Flujo de autenticación y navegación

1. `LoginPage.vue` llama a `AuthService.login(username, password)`.
2. `useAuthStore().login(access_token, refresh_token)` guarda tokens en `localStorage`.
3. `MainLayout.vue` pide `AuthService.userInfo()` al montar y guarda el usuario con `setUser`.
4. El interceptor de `src/boot/axios.ts` añade `Authorization: Bearer <access_token>`; ante un `401` intenta `AuthService.refreshToken()` una vez y repite la petición; si falla, hace `logout()`.
5. `router/index.ts` ejecuta `checkAuth()` en cada navegación y protege rutas con `meta.requiresAuth` / `meta.requiresGuest`.
6. Al cerrar sesión se limpian tokens y usuario y se redirige a `/login`.

---

## 7. Documentación relacionada

- `AGENT_CONTEXT.md`: estado del proyecto, bitácora de cambios y reglas para agentes/desarrolladores.
- `BEST_PRACTICES_AND_TS_MIGRATION.md`: guía de escalabilidad y plan de migración a TypeScript.
