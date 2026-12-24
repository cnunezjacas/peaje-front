# AGENT_CONTEXT.md — Bitácora y Handoff para Agentes

> Última actualización: 2026-12-24 (Fase 10: selección múltiple en tablas y borrado múltiple).
> Lee este archivo completo antes de tocar código. Después actualiza la sección **Registro de Cambios**.

---

## 1. Estado actual del proyecto

**Aplicación:** CUBAPEAJE (`vialidad-peaje`), SPA Quasar/Vue 3 para gestión de peajes.

### Terminado y funcionando

- Infraestructura Quasar + Vite + Vue 3 + Pinia + Vue Router (hash).
- Autenticación JWT: login, `userInfo`, refresh token automático en interceptor, logout, guards de ruta (`requiresAuth`, `requiresGuest`). Fase 3: store `auth` y `AuthService` tipados (`src/types/auth.ts`), tokens centralizados en `src/utils/tokenStorage.ts`, `RouteMeta` tipado en `src/router/types.d.ts`.
- Layout principal con header, drawer, menú jerárquico (nomencladores, entidades, almacén) y footer. Menú de usuario con configuración, ayuda y cerrar sesión.
- Páginas: Login, Inicio, Ayuda, Configuración, 404.
- Módulo **Nomencladores** (10 entidades): provincia, municipio, organismo, banco, tipo de cuenta, moneda, vehículo, exento, comprobante, forma de pago. Cada una con tabla, búsqueda, alta, edición y baja.
- Módulo **Entidades** (Fase 6): cuenta y estación con tabla paginada en servidor, búsqueda, alta, edición y baja; diálogos de alta de área de trabajo, terminal, punto de venta, operador, cliente y tramitador; tabla ADT. Tablas, altas, ediciones, diálogos y vista en `lang="ts"`; pestañas con `TabsManager`.
- Módulo **Almacén** (Fase 7): tarjeta blanca, tarjeta producida, proveedor y recepción de tarjeta blanca con tablas paginadas en servidor, búsqueda, alta, edición y baja; `DeleteGeneric` incluye la recepción de tarjeta blanca. Se retiraron del menú y las rutas los módulos incompletos sin backend (`recepcionDeTarjetaProducida`, `salidaTarjetaProducida`, `visualizarMovimientosInternos`).
- **Pestañas de gestión:** `TabsManager.vue` genérico dirigido por configuración (`nomenclatorTabs.ts`, `entityTabs.ts`, `storeTabs.ts`) con el composable `useTabsManager`; sustituye a `TabsNomenclator`, `TabsEntity` y `TabsStore`. Se eliminaron los agregadores `importFilesNomenclador.js`, `importFilesStore.js` y `filesEntity.js`.
- Componentes compartidos: `TableGeneric` (con modo servidor opcional: `serverSide`, `total`, evento `request`), `DialogDetails` (campos por entidad desde `detailsConfig.ts`), `DeleteGeneric` (borrado genérico con aviso de dependencias para provincia).
- **Fase 8 (compartidos, layouts, páginas y utilidades):** `TableGeneric`, `DialogDetails`, `DeleteGeneric`, `MenuItems`, `TreeItems`, `PrincipalNavLeft`, `AutoBreadcrumbs`, `PhoneNumberInput`, `nomenclator/view/ContentPage`, `useTableExport`, `imports`, `notify`, `boot/notify` y `utilsRoutes` están en TypeScript. Todo `.vue` con script usa `lang="ts"`; el único `.js` de `src/` es `utils/string.js`. `DeleteGeneric` borra con `deleteResource` (`DELETE_SERVICES` por categoría); no quedan usos de `useApi`, `getNomenclator` ni `checkField` en componentes y se eliminaron `getNomenclator.js` y `checkField.js`.
- **Textos y configuración separados (pre-Fase 9):** `src/utils/strings.ts` contiene solo textos (claves en inglés camelCase, valores en español, 184 claves, todas usadas y agrupadas por sección); `src/config/apiEndpoints.ts` tiene las 16 URLs de API; `src/config/ui.ts` tiene versión, año, tamaño de botón, backdrop de diálogo y clase `disabled`. Se eliminó `src/utils/string.js` y se corrigieron 23 referencias a claves inexistentes que pintaban textos vacíos (`nombre_ADT`, `numero_recepcion`, `anverso`, `fichero_chip`, etc.).
- **Carga y tema (pre-Fase 9):** los 3 `ContentPage.vue` ya no tienen overlay ni timers; `TableGeneric` y `TableADT` muestran `SkeletonTable` (`src/components/shared/skeleton/SkeletonTable.vue`) mientras cargan datos; `isRouteLoading` (`src/router/routeLoading.ts`) pinta una barra fina en el header durante la carga diferida de rutas. Tema claro/oscuro con `useTheme` (`src/composables/useTheme.ts`), plugin `Dark` en `quasar.config.ts` y botón sol/luna en la barra superior; preferencia en `localStorage` (`cubapeaje.theme`).
- **Tema por tokens (pre-Fase 9 C):** `src/css/app.scss` define variables CSS (`--app-primary`, `--app-secondary`, superficies, texto, menú, tablas, barras, skeleton y login) con variante en `body.body--dark`; `custom.css` y los componentes usan esas variables. Clases temáticas: `.first-color`, `.second-color`, `.app-toolbar`, `.app-table-header`, `.app-surface-alt`, `.app-drawer`. Para cambiar colores se editan solo los tokens de `app.scss`.
- **Iconos centralizados (pre-Fase 9 C):** `src/utils/utilsIcons.ts` es la fuente única (`MODULE_ICONS`, `UI_ICONS`, `UtilsIcons()`); `navigation.ts` toma de ahí los iconos del menú y de `meta.icon`, y `AutoBreadcrumbs` resuelve el icono del módulo por nombre de ruta. Cambiar un icono en `utilsIcons.ts` actualiza menú, rutas y breadcrumbs.
- **Menú lateral (pre-Fase 9 C):** el drawer tiene el logo fijo y el menú con scroll interno por rueda y barra oculta; los subniveles se animan con CSS grid; los grupos se abren solos si la ruta activa está dentro; el clic delega la navegación en `MainLayout` (`handleNavigation`).
- **Calidad (Fase 9):** `vitest.config.ts` con Vitest + Vue Test Utils + jsdom; specs de `createCrudService`, `useServerTable`, `auth` y `permissions` (`src/**/*.spec.ts`). Scripts `npm run lint`, `npm run typecheck`, `npm test` y `npm run build`; CI en `.github/workflows/ci.yml`. `strict`, `noUnusedLocals` y `noUnusedParameters` activos; ESLint con `no-unused-vars` en error y `no-explicit-any` en aviso (175 avisos).
- **Roles y permisos (Fase 9):** `AuthUser.roles?: string[]`; getters `roles`, `hasRole` y `hasAnyRole` en el store; `roles?: string[]` en `NavigationNode` y `RouteMeta`; `hasAnyRole` en `src/utils/permissions.ts`. El guard carga `userInfo` una vez si falta el usuario y redirige a `/` si falta rol; `getMenuItems(authStore.roles)` filtra el menú. Sin roles configurados en `navigation.ts` todo usuario autenticado ve y accede a todo.
- **Limpieza (Fase 9):** `.env` añadido a `.gitignore` (nunca estuvo versionado); eliminados `useApi.ts` (sin consumidores), `ExampleComponent.vue`, `EssentialLink.vue`, `exampleStore.ts` y `.eslintrc.js`.
- **Selección múltiple (Fase 10):** `TableGeneric` usa `selection="multiple"` y emite `seleccionado` con el arreglo de filas; `useServerTable` y `TableProvincia` emiten `onSelected` con arreglo; `useTabsManager` habilita Editar/Detalles solo con una fila y Eliminar con una o más (`src/utils/selection.ts`). `DeleteGeneric` borra en lote con `deleteManyResources`. Exportar sigue trayendo todos los registros.
- **Navegación dinámica (pre-Fase 9):** `src/config/navigation.ts` es la fuente única del menú y de las 22 rutas de gestión. `getMenuItems()` alimenta el drawer y el dropdown de `MainLayout`; `getModuleRoutes()` genera las rutas hijas de `MainLayout` en `router/routes.ts`. Cada módulo declara `id`, `label`, `icon` y `view` (`nomenclator` | `entity` | `store`). Añadir un módulo requiere un nodo en `navigation.ts` y su entrada en el `*Tabs.ts` del dominio.
- Utilidades: notificaciones, validaciones y regex (migradas a `.ts` en Fase 4), exportación a Excel/CSV/PDF (`useTableExport`), carga de catálogos (`getNomenclator`, `CheckField`).
- Base TypeScript: `tsconfig.json`, `env.d.ts`, `boot/axios.ts`, `router/*.ts`, `stores/*.ts`, `services/*.ts`, ESLint con `@vue/eslint-config-typescript` y `vue-tsc`.
- Capa HTTP unificada (Fase 1): una sola instancia `api` en `src/boot/axios.ts` (con interceptores de token/refresh) usada por todos, incluidos `utils/imports.ts` y los diálogos. `src/boot/api.js` eliminado. `useApi.ts` eliminado en Fase 9: los componentes usan servicios tipados.

### Parcial / en progreso

- **Migración a TypeScript:** todos los archivos de `src/` están en TS (no queda ningún `.js`). `strict`, `noUnusedLocals` y `noUnusedParameters` activos; las reglas `no-unsafe-*`, `no-floating-promises` y `no-misused-promises` siguen desactivadas hasta quitar los `any`.
- **Capa de servicios:** `createCrudService` (Fase 5) genera `list` paginado (`search`, `page`, `limit`), `create`, `update` (PATCH), `remove` y `exists`. Lo usan `ProvinciaService`, los 9 servicios de nomencladores y los servicios de entidad `CuentaService` (con `existsByNumeroBanco`) y `EstacionService` (`src/services/manage/*.service.ts`). `useServerTable` centraliza la lógica de las 12 tablas paginadas en servidor. `CatalogoService` (Fase 6) devuelve monedas, bancos, tipos de cuenta, provincias, organismos y municipios tipados desde los servicios. `utils/imports.js` ya no hace llamadas HTTP. Los componentes de almacén ya no usan `useApi()` ni `CheckField`: usan `TarjetaBlancaService`, `TarjetaProducidaService`, `ProveedorService` y `RecepcionTarjetaBlancaService`, que validan códigos y números duplicados. `DeleteGeneric` borra con `deleteResource` (`DELETE_SERVICES` por categoría en `deleteResource.service.ts`). `CatalogoService` cubre municipio, comprobante y el aviso de dependencias de provincia. Se eliminaron `getNomenclator.js` y `checkField.js`.
- **Almacén retirado:** `recepcion-tarjeta-producida`, `salida-tarjeta-producida` y `visualizar_movimientos_internos` se quitaron del menú, las rutas y la configuración de pestañas; el backend aún no tiene controladores ni servicios para ellos. Las claves de `STRINGS` se conservan para cuando se implementen.
- **Módulos de menú sin implementar:** orden de trabajo, tarjeta, transacción, facturación, contabilización, colecta, reportes.
- **Configuración de usuario:** cambio de contraseña solo existe en el servicio; no hay diálogo.
- **Bus de eliminación:** solo provincia advierte de nodos hijos; el resto tiene `TODO`.

### Pendiente / ausente

- Asignación real de roles: el front ya soporta `roles` en `userInfo`, `meta.roles` y el menú, pero el backend debe enviar los roles y falta declararlos en `src/config/navigation.ts`.
- Tests E2E y de componentes Vue montados con Quasar (hoy hay unitarios de servicios, composables, store y permisos).
- Internacionalización (textos fijos en español dentro de `STRINGS`).
- PWA/SSR/Electron/Capacitor: configurados en `quasar.config.ts` pero no usados.

---

## 2. Registro de cambios (Log)

Formato: `## [AAAA-MM-DD] — <título>`
Incluye: agente/persona, archivos tocados, motivo, cómo se probó y riesgos.

### [2026-12-24] — Fase 10: selección múltiple y borrado múltiple
- **Agente:** Buffy (refactor TS, fork `peaje-front`).
- **Archivos:** `src/utils/selection.ts`, `src/utils/selection.spec.ts`, `src/services/manage/deleteResource.service.spec.ts` (nuevos); `src/components/shared/table/TableGeneric.vue`, `src/composables/useServerTable.ts`, `src/composables/useServerTable.spec.ts`, `src/composables/useTabsManager.ts`, `src/components/shared/dialogsDelete/DeleteGeneric.vue`, `src/services/manage/deleteResource.service.ts`, `src/pages/manage/nomenclator/provincia/table/TableProvincia.vue`, `src/pages/manage/entity/tables/TableADT.vue`, `src/utils/strings.ts`; `README.md`, `ONBOARDING.md`, `AGENT_CONTEXT.md`, `FASES_MIGRACION.md`.
- **Motivo:** permitir seleccionar varias filas para eliminarlas en conjunto, mantener Editar/Detalles disponibles solo con una fila y conservar Exportar con todos los registros.
- **Cambios:** `TableGeneric` cambia a `selection="multiple"` y emite las filas seleccionadas como arreglo (`[]` al vaciar). `useServerTable.DataSelected` y `TableProvincia.DataSelected` filtran filas con `id` y emiten `onSelected` con arreglo; `UpdateTable`, `EmptySelected` y la búsqueda con debounce limpian selección y avisan con `onSelected []`; la paginación ya limpiaba desde `TableGeneric`. `useTabsManager` normaliza la selección y aplica `getSelectionTabState`: 0 filas bloquea Editar/Eliminar/Detalles; 1 fila habilita los tres; 2+ solo habilita Eliminar; Agregar, Exportar y Actualizar no dependen de la selección. `DeleteGeneric` recibe fila o arreglo, muestra confirmación con cantidad, revisa hijos de todas las provincias seleccionadas y borra con `deleteManyResources` (sigue si falla un id y notifica error parcial). `TableADT` también usa selección múltiple. Claves nuevas en `STRINGS`.
- **Commits:** `8a9bf42` (`feat(tables): agregar seleccion multiple y borrado multiple`) y el commit de documentación.
- **Pruebas:** `npm run lint` (0 errores, 178 avisos de `no-explicit-any`), `npm run typecheck`, `npm test` (28 pruebas) y `npm run build` en 0. Sin prueba en navegador.
- **Riesgos:** comprobar en navegador la columna de selección con `selection="multiple"` en Quasar (checkboxes y seleccionar todo), que Editar/Detalles queden deshabilitados con 2+ filas, que el borrado múltiple refresque la tabla y limpie la selección, y que Exportar descargue todos los registros del filtro. El borrado múltiple es secuencial (petición por id) y no es transaccional: si el backend rechaza un id, los demás se borran y se avisa error parcial. `TableADT` no está montado en ninguna vista actual.

### [2026-12-24] — Fase 9: tests, CI, roles, TypeScript estricto y limpieza
- **Agente:** Buffy (refactor TS, fork `peaje-front`).
- **Archivos:** `vitest.config.ts`, `src/services/createCrudService.spec.ts`, `src/composables/useServerTable.spec.ts`, `src/stores/auth.spec.ts`, `src/utils/permissions.ts`, `src/utils/permissions.spec.ts`, `.github/workflows/ci.yml` (nuevos); `src/services/createCrudService.ts`, `src/stores/auth.ts`, `src/types/auth.ts`, `src/types/navigation.ts`, `src/config/navigation.ts`, `src/router/types.d.ts`, `src/router/index.ts`, `src/layouts/MainLayout.vue`; `tsconfig.json`, `quasar.config.ts`, `eslint.config.js`, `package.json`, `package-lock.json`, `.gitignore`, `src/components/shared/table/TableGeneric.vue`, `src/pages/manage/entity/tables/TableADT.vue`, `src/composables/useTableExport.ts`, `src/utils/imports.ts` y 50+ componentes `.vue` con refs sin uso o tipos estrictos; eliminados `src/composables/useApi.ts`, `src/components/ExampleComponent.vue`, `src/components/EssentialLink.vue`, `src/stores/exampleStore.ts` y `.eslintrc.js`; `README.md`, `ONBOARDING.md`, `AGENT_CONTEXT.md`, `FASES_MIGRACION.md`.
- **Motivo:** cerrar la migración con pruebas, integración continua, autorización por roles y TypeScript estricto, y retirar restos de plantilla.
- **Cambios:** Vitest + Vue Test Utils + jsdom con 19 pruebas; se corrigió `normalizePage` para leer `total`, `page` y `limit` de `data.meta`. CI con `npm ci`, lint, typecheck, tests y build. Roles opcionales en `AuthUser`, `NavigationNode` y `RouteMeta`; el guard carga `userInfo` si falta el usuario y bloquea rutas sin rol; el menú filtra por rol; sin roles configurados no cambia el comportamiento. `tsconfig` y `quasar.config` con `strict`, `noUnusedLocals` y `noUnusedParameters`; corregidos 162 errores de tipos (refs sin uso, `backdropFilter`, opciones de select, `CoinOption.tasa`, guardas de exportación e `imports`). ESLint: `no-unused-vars` error y `no-explicit-any` aviso (175 avisos). `.env` en `.gitignore`; retirados `useApi.ts`, restos de plantilla y `.eslintrc.js`. `npm run lint` ahora usa el patrón explícito y se añadieron `typecheck` y `test`.
- **Commits:** `82b72f8` limpieza de plantilla y `.env`; `18f6e60` Vitest y fix de paginación anidada; `a9be878` roles y permisos; `06eeba2` TypeScript estricto; `82e6c25` CI.
- **Pruebas:** `npm run lint` (0 errores, 175 avisos), `npm run typecheck`, `npm test` (19 pruebas) y `npm run build` en 0. Sin prueba en navegador.
- **Riesgos:** comprobar en navegador que tablas y diálogos siguen funcionando tras quitar refs sin uso y tipar selects (los refs `tableGeneric`, `deleteDialog` y `detailsDialog` se conservan con `void` porque el template los usa como `ref`). El guard ahora llama a `auth/userInfo` antes de entrar a una ruta protegida si no hay usuario; verificar que no introduce doble petición ni redirecciones. Los roles solo aplican cuando el backend los devuelve en `userInfo` y se declaran en `navigation.ts`.

### [2026-12-24] — Pre-Fase 9: textos en TypeScript, skeleton de carga y tema claro/oscuro
- **Agente:** Buffy (refactor TS, fork `peaje-front`).
- **Archivos:** `src/utils/strings.ts`, `src/config/apiEndpoints.ts`, `src/config/ui.ts`, `src/components/shared/skeleton/SkeletonTable.vue`, `src/composables/useTheme.ts`, `src/router/routeLoading.ts` (nuevos); `src/utils/string.js` (eliminado); 88 archivos con usos de `STRINGS` actualizados; `src/components/shared/table/TableGeneric.vue`, `src/pages/manage/entity/tables/TableADT.vue`, los 3 `ContentPage.vue`, `src/router/index.ts`, `src/layouts/MainLayout.vue`, `src/App.vue`, `src/pages/LoginPage.vue`, `quasar.config.ts`, `src/css/app.scss`; `ONBOARDING.md`, `AGENT_CONTEXT.md`, `FASES_MIGRACION.md`.
- **Motivo:** los spinners de `ContentPage` usaban `setTimeout(1500/3000 ms)`, polling con `requestAnimationFrame` y un tope de 5 s, con riesgo de loading eterno y sin estado real; `string.js` mezclaba textos, URLs de API y estilos con nombres en español e inglés y 70 claves sin uso; faltaba tema oscuro.
- **Cambios:** `STRINGS` en TS con 184 claves usadas (se quitaron 70 sin uso), claves en inglés camelCase y valores en español; URLs a `API_ENDPOINTS`; constantes de UI a `UI` (se quitaron `TableAlign`, `timeLoadTables` e `iconSm`). Se corrigieron 23 referencias a claves inexistentes que pintaban vacío. `SkeletonTable` genérico con shimmer y soporte de tema; `TableGeneric` y `TableADT` lo usan; los `ContentPage` de los 3 dominios se reducen a `TabsManager`; barra de progreso de rutas con estado real del router. Tema claro/oscuro con `useTheme`, `Dark` en `framework.plugins`, botón sol/luna en `MainLayout` y ajustes `body.body--dark` en `app.scss`.
- **Commits:** `refactor(utils): migrar textos a TypeScript y extraer URLs y constantes de UI` (`e4e17ad`), `fix(ui): reemplazar spinner frágil por skeleton genérico y barra de progreso de rutas` (`1e86d91`), `feat(theme): agregar cambio de tema claro/oscuro en la barra superior` (`de94932`) y el commit de documentación.
- **Pruebas:** `npx vue-tsc --noEmit`, `npm run lint` y `npm run build` en 0. Sin prueba en navegador.
- **Riesgos:** comprobar en navegador que el skeleton se adapta al tema oscuro, que el botón de tema persiste tras recargar, que la barra de progreso aparece en conexiones lentas y que los textos que antes salían vacíos (ADT, recepción de tarjeta blanca, tarjeta producida) ahora se muestran. `codeFormat` es un texto nuevo para una regla sin consumidores. `UI` no usa `as const` para permitir cadena vacía o `disabled` en los botones.

### [2026-12-24] — Pre-Fase 9 C: tokens de tema, iconos centralizados y menú lateral
- **Agente:** Buffy (refactor TS, fork `peaje-front`).
- **Archivos:** `src/css/app.scss`, `src/css/custom.css`, `src/utils/utilsIcons.ts`, `src/config/navigation.ts`, `src/pages/manage/breadcrumbs/AutoBreadcrumbs.vue`, `src/layouts/MainLayout.vue`, `src/layouts/MenuItems.vue`, `src/layouts/TreeItems.vue`, `src/components/PrincipalNavLeft.vue`, `src/components/shared/table/TableGeneric.vue`, `src/components/shared/skeleton/SkeletonTable.vue`, `src/components/shared/DialogDetails.vue`, `src/pages/LoginPage.vue`, `src/pages/manage/tabs/TabsManager.vue`, `src/pages/manage/entity/tables/TableADT.vue` y altas/ediciones con fondos o bordes fijos (`bg-grey-4`, `#e0e0e0`, `#ccc`); `AGENT_CONTEXT.md`, `FASES_MIGRACION.md`, `ONBOARDING.md`.
- **Motivo:** el tema oscuro dejaba botones, menús y fondos con colores del tema claro; los iconos estaban repetidos entre menú, tablas y breadcrumbs; la barra lateral mostraba barra de desplazamiento al abrir nodos y sus transiciones lentas (1.5 s) hacían el menú poco fluido.
- **Cambios:** tokens CSS claro/oscuro en `app.scss` y `custom.css` usando variables (primario, secundario, superficies, texto, menú, cabecera de tabla, barra de pestañas, skeleton y login); overrides oscuros para utilidades fijas de Quasar (`text-dark`, `text-grey-*`, `bg-dark`); `bg-grey-4` y bordes fijos sustituidos por clases/tokens. `utilsIcons.ts` con mapa completo de módulos, grupos y acciones; `navigation.ts` y `AutoBreadcrumbs` usan `UtilsIcons` y `meta.icon` sale del nodo. Menú lateral: drawer flex con logo fijo y menú con scroll interno por rueda sin barra visible; expansión animada con CSS grid; apertura automática del grupo activo; `PrincipalNavLeft` solo emite `nav-clicked` y `MainLayout` navega; `TreeItems` usa `v-model` para evitar doble expansión. En `app.scss`, las reglas del drawer van sobre `.app-drawer.q-drawer__content` porque QDrawer coloca las clases del componente en el div `.q-drawer__content`, no en el `<aside>` raíz; así el contenido es columna flex con `overflow: hidden` y solo `.scrollable-menu` hace scroll (sin barra visible).
- **Pruebas:** `npx vue-tsc --noEmit`, `npx eslint "src/**/*.{js,ts,vue}"` y `npm run build` en 0. Sin prueba en navegador.
- **Riesgos:** revisar en navegador los dos temas (tablas, drawer, pestañas, diálogos, login, skeleton), que el menú lateral haga scroll con la rueda sin barra visible y que los breadcrumbs tomen el icono del módulo. `color="blue-8"` y `text-green-10` (TableADT) siguen siendo colores fijos de Quasar.

### [2026-12-23] — Pre-Fases de navegación dinámica (configuración, rutas y menú)
- **Agente:** Buffy (refactor TS, fork `peaje-front`).
- **Archivos:** `src/types/navigation.ts`, `src/config/navigation.ts` (nuevos); `src/router/routes.ts`; `src/layouts/MainLayout.vue`, `src/components/PrincipalNavLeft.vue`, `src/layouts/TreeItems.vue`; `AGENT_CONTEXT.md`, `FASES_MIGRACION.md`.
- **Motivo:** había 22 rutas de módulos repetidas al mismo tipo de `ContentPage.vue` y un menú escrito a mano en `MainLayout.vue`; añadir una entidad obligaba a tocar rutas, menú y configuración de pestañas.
- **Cambios:** `NAVIGATION` en `src/config/navigation.ts` define grupos, subgrupos, separadores y módulos con `id`, `label`, `icon`, `view` y `breadcrumb` opcional, usando las claves de `STRINGS` existentes. `getMenuItems()` construye el árbol `MenuItem` con niveles e `idPadre` derivados; `getModuleRoutes()` genera las rutas hijas con su `meta` (breadcrumb, icono `post_add`, `requiresAuth`) y la carga diferida del `ContentPage.vue` del dominio (`nomenclator`, `entity`, `store`). `routes.ts` conserva login, inicio, ayuda, configuración y 404. `MainLayout.vue` usa `getMenuItems()` en el drawer y en el dropdown. `PrincipalNavLeft` y `TreeItems` ya no navegan cuando el item no tiene `id`.
- **Commits:** `feat(navigation): agregar configuración única de rutas y menú`, `feat(router): generar rutas de gestión desde la configuración de navegación` y `refactor(layout): generar el menú de navegación desde la configuración`.
- **Pruebas:** `npx vue-tsc --noEmit`, `npm run lint` y `npm run build` en 0. Sin prueba en navegador.
- **Riesgos:** el orden de las rutas y del menú sigue el de `NAVIGATION`; los nodos sin `view` (reportes, orden de trabajo, tarjeta, transacción, facturación, contabilización, colecta) no tienen ruta, igual que antes. Verificar en navegador que cada módulo abre su `ContentPage` y que los breadcrumbs conservan sus textos.
### [2026-12-23] — Fase 8: componentes compartidos, layouts, páginas y utilidades en TypeScript
- **Agente:** Buffy (refactor TS, fork `peaje-front`).
- **Archivos:** `src/utils/notify/notify.ts`, `src/boot/notify.ts`, `src/utils/utilsRoutes/utilsRoutes.ts`, `src/utils/imports.ts`, `src/composables/useTableExport.ts` (desde `.js`); `src/services/manage/deleteResource.service.ts`, `src/types/menu.ts` (nuevos); `src/components/shared/table/TableGeneric.vue`, `src/components/shared/DialogDetails.vue`, `src/components/shared/dialogsDelete/DeleteGeneric.vue`, `src/components/PrincipalNavLeft.vue`, `src/layouts/MenuItems.vue`, `src/layouts/TreeItems.vue`, `src/pages/manage/breadcrumbs/AutoBreadcrumbs.vue`, `src/pages/utils/PhoneNumberInput.vue`, `src/pages/manage/nomenclator/view/ContentPage.vue`; `src/pages/manage/nomenclator/municipio/{add,update}/*.vue`, `src/pages/manage/nomenclator/comprobante/{add,update}/*.vue`; `src/layouts/MainLayout.vue` (tipo de `handleConfigClick`); imports sin `.js` en todo `src/`; eliminados `getNomenclator.js` y `checkField.js`; `AGENT_CONTEXT.md`, `FASES_MIGRACION.md`.
- **Motivo:** la guía de Fase 8 pedía completar la migración a TS de compartidos, layouts, páginas y utilidades, y quitar los últimos helpers HTTP antiguos.
- **Cambios:** utilidades base en TS (`notify` síncrono, `imports` tipado, `utilsRoutes` con `RouteLocationNormalizedLoaded`, `useTableExport` tipado, `boot/notify.ts`). `DeleteGeneric` deja `useApi` y `getNomenclator`: borra con `deleteResource(category, id)` y consulta municipios con `CatalogoService.getMunicipios`; municipio y comprobante cargan provincias y monedas con `CatalogoService` y notifican error si falla la carga. `TableGeneric`, `DialogDetails`, `DeleteGeneric`, `MenuItems`, `TreeItems`, `PrincipalNavLeft` (tipo `MenuItem`), `AutoBreadcrumbs`, `PhoneNumberInput` y `nomenclator/view/ContentPage` pasan a `lang="ts"`. `TreeItems` elimina la llamada a un ref nulo `gestGlobalRef`.
- **Commits:** `refactor(utils): migrar notify, imports, utilsRoutes y useTableExport a TypeScript` (`6671abc`), `feat(services): agregar servicio genérico de eliminación por categoría` (`70bf8ff`), `refactor(shared): migrar TableGeneric, DialogDetails y DeleteGeneric a TypeScript` (`d428f62`), `refactor(nomenclator): reemplazar getNomenclator por CatalogoService` (`6ab77b2`), `refactor(layouts): migrar menús y navegación a TypeScript` (`89d4e88`) y `refactor(pages): migrar AutoBreadcrumbs, PhoneNumberInput y ContentPage de nomenclador a TypeScript`.
- **Pruebas:** `npx vue-tsc --noEmit` (código 0), `npm run lint` (código 0) y `npm run build` (SPA compilada con éxito). Búsqueda sin resultados de `useApi`, `getNomenclator` y `checkField` en componentes; sin `.vue` con `<script setup>` sin `lang="ts"`. Sin prueba en navegador.
- **Riesgos:** la búsqueda de municipios por provincia en `DeleteGeneric` ahora depende del filtro `provincia_id` del backend; si el backend no lo aplica, el aviso de dependencias de provincia puede no salir. `CatalogoService.getMunicipios` consulta con `limit: 100000`. `DeleteGeneric` usa `DELETE_SERVICES`: si falta una categoría, muestra "Módulo no soportado para eliminación". Probar en navegador alta/edición/baja en los tres módulos, exportación y el aviso al borrar una provincia con municipios.

### [2026-12-23] — Fase 7: módulo Almacén con servicios tipados y paginación en servidor
- **Agente:** Buffy (refactor TS, fork `peaje-front`).
- **Archivos:** `src/types/tarjetaBlanca.ts`, `src/types/tarjetaProducida.ts`, `src/types/proveedor.ts`, `src/types/recepcionTarjetaBlanca.ts`, `src/services/manage/tarjetaBlanca.service.ts`, `tarjetaProducida.service.ts`, `proveedor.service.ts`, `recepcionTarjetaBlanca.service.ts` (nuevos); `src/pages/manage/store/**` (4 tablas, altas, ediciones, nueva `UpdateRecepcionTarjetaBlanca.vue`, `view/ContentPage.vue`); eliminado `src/pages/manage/store/dialogsInsert/DialogAddSalidaTarjetaProducida.vue`; `src/config/storeTabs.ts`, `src/components/shared/dialogsDelete/DeleteGeneric.vue`, `src/utils/utilsDelete.ts`, `src/layouts/MainLayout.vue`, `src/router/routes.ts`, `AGENT_CONTEXT.md`, `FASES_MIGRACION.md`.
- **Motivo:** el módulo Almacén seguía con `useApi()`, `CheckField` y paginación en cliente; además había módulos incompletos en el menú y las rutas sin backend.
- **Cambios:** servicios CRUD tipados con `createCrudService` y validación de código/número duplicado (`existsByCodigo`, `existsByNumero`). Las 4 tablas usan `useServerTable`, búsqueda y paginación en servidor, `align` literal y `getAllRows`; se corrigió el título de recepción (`name_recepcion_de_tarjeta_blanca`). Altas y ediciones pasan a `lang="ts"` y usan servicios y `CatalogoService` para monedas; se agregó `UpdateRecepcionTarjetaBlanca` y se registró en `storeTabs.ts`, con alta/edición/baja en `DeleteGeneric` y `UtilsDelete`. Se quitaron del menú, rutas y `storeTabs.ts` `recepcionDeTarjetaProducida`, `salidaTarjetaProducida` y `visualizarMovimientosInternos`; se borró el diálogo provisional de salida. Las claves de `STRINGS` se conservan.
- **Pruebas:** `npx vue-tsc --noEmit` (código 0), `npm run lint` (código 0) y `npm run build` (SPA compilada con éxito). Sin prueba en navegador.
- **Riesgos:** la búsqueda de recepciones en el backend no incluye producto ni proveedor (antes filtraba en cliente); probar alta/edición/baja y la búsqueda en navegador. `existsByCodigo`/`existsByNumero` consultan hasta 100000 registros con `search`. El estado de fecha de recepción se envía como `YYYY-MM-DD`.

### [2026-12-23] — Pestañas dinámicas con `TabsManager` (pre-Fase 7)
- **Agente:** Buffy (refactor TS, fork `peaje-front`).
- **Archivos:** `src/pages/manage/tabs/TabsManager.vue`, `src/composables/useTabsManager.ts`, `src/types/tabs.ts`, `src/config/nomenclatorTabs.ts`, `src/config/entityTabs.ts`, `src/config/storeTabs.ts` (nuevos); `src/pages/manage/nomenclator/view/ContentPage.vue`, `src/pages/manage/entity/view/ContentPage.vue`, `src/pages/manage/store/view/ContentPage.vue`; eliminados `TabsNomenclator.vue`, `TabsEntity.vue`, `TabsStore.vue`, `importFilesNomenclador.js`, `importFilesStore.js`, `filesEntity.js`.
- **Motivo:** los tres componentes de pestañas concentraban listas repetidas de diálogos, tablas, rutas y acciones (954, 630 y 487 líneas) y eran difíciles de mantener.
- **Cambios:** `TabsManager.vue` renderiza las pestañas de acción y los componentes de cada entidad según `TabsGroupConfig`. Cada módulo declara sus ítems en `src/config/*Tabs.ts` con `routeKey`, componente de alta, edición y tabla; el comportamiento común (selección, bloqueo de pestañas, alta, edición, baja, actualización, búsqueda, detalles y exportación) vive en `useTabsManager.ts`. La tabla activa se actualiza con `refreshMethod` (por defecto `init`; nomencladores usan `UpdateTable` salvo provincia y municipio). `TabsManager` escucha `@onSelected` en todas las tablas (corrige la selección de 8 nomencladores que aún usaban `@seleccionado`) y corrige la visibilidad de `recepcionDeTarjetaBlanca` en almacén. La exportación de nomencladores usa la tabla activa y `getAllRows`; entidad y almacén conservan sus avisos `TODO`. Los agregadores de imports sin consumidores se eliminaron.
- **Pruebas:** `npx vue-tsc --noEmit` (código 0), `npm run lint` (código 0) y `npm run build` (SPA compilada con éxito). Sin prueba en navegador.
- **Riesgos:** el orden de montaje cambia: todas las entidades se montan con `v-show` (igual que antes con `display: none`) y los diálogos son compartidos; comprobar en navegador alta/edición/baja/exportación en nomencladores, entidades y almacén, y la selección en tablas de organismo, banco, tipo de cuenta, moneda, vehículo, exento, comprobante y forma de pago.

### [2026-12-23] — Normalización de nombres a CamelCase/PascalCase (pre-Fase 7)
- **Agente:** Buffy (refactor TS, fork `peaje-front`).
- **Archivos:** componentes y vistas `.vue` de `src/pages/manage/**`, `src/pages/manage/breadcrumbs/AutoBreadcrumbs.vue`, `src/layouts/TreeItems.vue`; carpetas `dialogsDelete`, `dialogsInsert`, `tipoCuenta`, `tarjetaBlanca`, `tarjetaProducida`, `recepcionTarjetaBlanca`, `utilsAxios`, `utilsRoutes`; utils `expresionesRegulares.ts`, `validacionesGenerales.ts`, `importFilesNomenclador.js`, `importFilesStore.js`, `filesEntity.js`, `utilsDelete.ts`, `utilsIcons.ts`, `formatCardNumberBank.ts`, `checkField.js`, `utilsRoutes.js`; `src/stores/exampleStore.ts`; imports, rutas y etiquetas actualizados en todo `src/`.
- **Motivo:** unificar el proyecto según la convención de nombres de Vue y Quasar y dar consistencia antes de la Fase 7.
- **Cambios:** `.vue` en PascalCase (`ContentPage.vue`, `TableADT.vue`, `TabsStore.vue`, `TreeItems.vue`, `AutoBreadcrumbs.vue`, `DialogAdd*.vue`); módulos `.ts`/`.js` y carpetas en camelCase. Se actualizaron `router/routes.ts`, `importFilesNomenclador.js`, `importFilesStore.js`, `filesEntity.js`, `TableGeneric.vue`, `MainLayout.vue`, las vistas `ContentPage.vue` y todos los imports de utilidades y componentes.
- **Pruebas:** `npx vue-tsc --noEmit` (código 0) y `npm run lint` (código 0) tras cada bloque de renombrado. Sin prueba en navegador.
- **Riesgos:** el cambio es solo de nombres; cualquier import externo o enlace a rutas de archivo (no de URL) debe usar los nombres nuevos. Las claves de `STRINGS` y las URLs de API no se tocaron.

### [2026-12-23] — Fase 6: módulo Entidades con servicios tipados y paginación en servidor
- **Agente:** Buffy (refactor TS, fork `peaje-front`).
- **Archivos:** `src/types/cuenta.ts`, `src/types/estacion.ts`, `src/services/manage/cuenta.service.ts`, `src/services/manage/estacion.service.ts` (nuevos); `src/services/nomenclador/catalogo.service.ts`; `src/utils/utils_axios/entity/FormatCardNumberBank.ts` y `searchIdAccount.ts` (desde `.js`); `CheckBankAccount.js` (eliminado); `src/pages/manage/entity/cuenta/**`, `src/pages/manage/entity/estacion/**`, `src/pages/manage/entity/dialogs_insert/**`, `src/pages/manage/entity/tables/table_ADT.vue`, `src/pages/manage/entity/view/content_page.vue`, `src/pages/manage/tabs/TabsEntity.vue`; `AGENT_CONTEXT.md`, `FASES_MIGRACION.md`.
- **Motivo:** el módulo Entidades seguía con `useApi()`, helpers `CheckField`/`CheckBankAccount` y paginación en cliente.
- **Cambios:** `CuentaService` y `EstacionService` usan `createCrudService`; `CuentaService.existsByNumeroBanco` valida duplicados por número y banco. `TableCuenta` y `TableEstacion` usan `useServerTable`, búsqueda y paginación en servidor, `align` literal y `getAllRows`. `AddCuenta`/`UpdateCuenta` y `AddEstacion`/`UpdateEstacion` pasan a `lang="ts"` y usan servicios; estación envía `provincia_id`, `municipio_id` y `cuenta_cup_id` (el DTO del backend exige esos nombres y no acepta `cuentaCuc`). Los seis diálogos de alta, la tabla ADT y la vista pasan a TS; cliente y tramitador cargan catálogos con `CatalogoService`. `TabsEntity` pasa a TS y escucha `@onSelected` (antes `@seleccionado`, por lo que la selección no llegaba). `CatalogoService` corrige la lectura de respuestas paginadas y carga listas completas (`limit: 100000`).
- **Backend (fuera de este repo):** en `api/src/manage/modules-entity/estaciones/dtos/query-estaciones.dto.ts` se quitó `@Max(100)` de `limit` para que la opción "All" traiga todos los registros; `npx tsc --noEmit` del backend pasa con código 0.
- **Pruebas:** `npx vue-tsc --noEmit` (código 0) y `npm run lint` (código 0). Sin prueba en navegador.
- **Riesgos:** el backend no acepta ni devuelve `cuentaCuc` (está comentado en DTO/entidad); el formulario mantiene la validación local de CUC y la columna puede quedar vacía. `searchIdAccount` busca por número con `limit: 100000`. `dialog_add_area_trabajo.vue` usaba una regla inexistente en la plantilla y se cambió a `rulesAddNombre_ADT`.

### [2026-12-23] — Documentación: plan de fases en `FASES_MIGRACION.md`
- **Agente:** Buffy (refactor TS, fork `peaje-front`).
- **Archivos:** `FASES_MIGRACION.md` (nuevo), `AGENT_CONTEXT.md`.
- **Motivo:** llevar un orden lógico de las fases hechas y pendientes.
- **Cambios:** resume Fases 0–5 (hechas) y define Fases 6–9 (entidades, almacén, componentes compartidos/utilidades y calidad).
- **Pruebas:** revisión estática; sin cambios de código.
- **Riesgos:** ninguno en runtime.

### [2026-12-22] — Fase 5: fábrica CRUD tipada y nomencladores con paginación en servidor
- **Agente:** Buffy (refactor TS, fork `peaje-front`).
- **Archivos:** `src/services/createCrudService.ts`, `src/composables/useServerTable.ts`, `src/types/table.ts` y un tipo + servicio por nomenclador (nuevos); `src/services/manage/provincia.service.ts`; 10 tablas, 10 altas y 10 ediciones de `src/pages/manage/nomenclator/**`; `AGENT_CONTEXT.md`.
- **Motivo:** los nomencladores seguían llamando a la API con `useApi()` y sus tablas traían todos los registros para paginar en cliente.
- **Cambios:** `createCrudService<T, P, Q>` centraliza `list` (envía `search`, `page`, `limit` y normaliza `data`/`items` y `total`/`meta.total`), `create`, `update`, `remove` y `exists` (consulta `limit` amplio y compara por texto). `useServerTable` gestiona carga, paginación, debounce de búsqueda de 300 ms, selección y `getAllRows` para exportar. Las 10 tablas de nomenclador usan servicio + `serverSide`, con `align` en literales y búsqueda en servidor. Las 20 altas/ediciones usan `lang="ts"`, su servicio y ya no importan `useApi()` ni `CheckField`; se agregó `openModal` (aviso "Implementar") donde la plantilla lo referenciaba.
- **Pruebas:** `npx vue-tsc --noEmit` (código 0) y `npm run lint` (código 0). Sin prueba en navegador.
- **Riesgos:** la búsqueda del backend usaba `LOWER(codigo)` sobre columnas enteras en provincia (corregido con `CAST` en `provincia.service.ts` del backend); los demás nomencladores tienen `codigo` en texto. `exists` consulta hasta 100000 registros. Las tablas de entidades y almacén siguen en modo cliente.

### [2026-12-22] — Fase 4: ProvinciaService paginado, utilidades TS y paginación en servidor
- **Agente:** Buffy (refactor TS, fork `peaje-front`).
- **Archivos:** `src/types/provincia.ts` (nuevo); `src/services/manage/provincia.service.ts`; `src/config/detailsConfig.ts` (desde `.js`); `src/utils/UtilsDelete.ts`, `UtilsIcons.ts`, `expresiones_regulares.ts`, `validaciones_generales.ts` (desde `.js`); `src/components/shared/table/TableGeneric.vue`; `src/pages/manage/nomenclator/provincia/table/TableProvincia.vue`; `src/pages/manage/tabs/TabsNomenclator.vue`; `src/pages/manage/tabs/TabsEntity.vue`; componentes `.vue` con imports actualizados; `AGENT_CONTEXT.md`.
- **Motivo:** el servicio de provincia no cubría el CRUD, las utilidades/configuración seguían en JS y la tabla traía todos los registros para paginar en cliente.
- **Cambios:** `Provincia`, `ProvinciaPayload`, `ProvinciaQuery` y `ProvinciaPage` en `src/types/provincia.ts`. `ProvinciaService` usa `STRINGS.urlApiProvincia`; `list` envía `search`, `page` y `limit`, y normaliza respuestas con `data`/`items` y `total`/`meta.total`; `create` (POST), `update` (PATCH) y `remove` (DELETE). `detailsConfig` tipado con `DetailField` y `EntityDetailsConfig`; validaciones con `ValidationRule[]` de Quasar; `UtilsDelete`/`UtilsIcons` tipados. `TableGeneric` agrega props opcionales `serverSide` y `total`, emite `request` con `page` y `rowsPerPage`, limpia selección al cambiar de página y expone `resetPagination`; sin `serverSide` conserva el comportamiento anterior. `TableProvincia.vue` pasa a `lang="ts"` y usa `ProvinciaService.list` con debounce de 300 ms en la búsqueda y `getAllRows` para exportar todo el filtro desde `TabsNomenclator`.
- **Commits:** `feat(provincia): tipar modelo y completar ProvinciaService` (`e378f1c`), `refactor(config): migrar detailsConfig a TypeScript` (`4c49eb5`), `refactor(utils): migrar utilidades y validaciones a TypeScript` (`095ee88`), `feat(table): soportar paginación del servidor en TableGeneric` (`a1d71fc`) y `feat(provincia): paginar la tabla con ProvinciaService` (`c48fed8`).
- **Pruebas:** `npx vue-tsc --noEmit` (código 0) y `npm run lint` (código 0). Sin prueba en navegador.
- **Riesgos:** la normalización de la respuesta paginada acepta `data`/`items` y `total` directo o en `meta`; confirmar con la respuesta real de NestJS. `AddProvincia` y `UpdateProvincia` siguen con `useApi()` (Fase 5). La exportación de provincia pide `limit = total` y el resto de tablas mantiene la carga completa en cliente.

### [2026-12-22] — Fase 3: stores de Pinia y autenticación tipados
- **Agente:** Buffy (refactor TS, fork `peaje-front`).
- **Archivos:** `src/types/auth.ts` (nuevo); `src/utils/tokenStorage.ts` (nuevo); `src/stores/auth.ts`; `src/services/auth.service.ts`; `src/boot/axios.ts`; `src/router/types.d.ts` (nuevo); `AGENT_CONTEXT.md`.
- **Motivo:** el store de auth tenía tipos repetidos en `setUser`, el servicio devolvía `any` y los tokens se leían con `localStorage` directo en varios sitios.
- **Cambios:** `AuthUser`, `LoginResponse` y `ChangePasswordPayload` en `src/types/auth.ts`. `tokenStorage` agrupa `getAccessToken`, `getRefreshToken`, `saveTokens` y `clearTokens`. El store usa `AuthState` y `tokenStorage` con las mismas acciones y firmas. `AuthService` tipa sus métodos y usa `ChangePasswordPayload`; mismos endpoints. `boot/axios.ts` lee tokens con `tokenStorage`; misma lógica de refresh y logout. `RouteMeta` declara `requiresAuth`, `requiresGuest`, `breadcrumb` e `icon`. Sin cambios en consumidores ni en lógica de negocio.
- **Commits:** `feat(types): agregar tipos de autenticación y tokenStorage` (`cdbf672`), `refactor(auth): tipar store y servicio de autenticación` (`10c1d71`), `refactor(axios): leer tokens con tokenStorage` (`e419d4d`) y `feat(router): tipar RouteMeta` (`0b46d39`).
- **Pruebas:** `npx vue-tsc --noEmit` (código 0), `npm run lint` (código 0) y búsqueda de `localStorage` limitada a `src/utils/tokenStorage.ts`. Sin prueba en navegador.
- **Riesgos:** el interceptor de refresh y el store dependen de `tokenStorage`; si se cambia una clave, debe hacerse solo en ese helper. Probar login, logout, refresh y guards en navegador.

### [2026-12-22] — Fase 2: catálogos por servicios tipados
- **Agente:** Buffy (refactor TS, fork `peaje-front`).
- **Archivos:** `src/services/nomenclador/catalogo.service.ts` (nuevo); `src/pages/manage/entity/dialogs_insert/dialog_add_terminal.vue`; `src/utils/imports.js`; `AGENT_CONTEXT.md`.
- **Motivo:** había llamadas `api.get` directas fuera de servicios en `utils/imports.js` y en el diálogo de alta de terminal.
- **Cambios:** `CatalogoService` expone `getMonedas`, `getBancos`, `getTiposCuenta` con tipos `IMoneda`, `IBanco` e `ITipoCuenta`. El diálogo de terminal usa el servicio, conserva el mapeo (`id`/`codigo` para banco, `id`/`nombre` para cuenta, con respaldo en `_id`) y notifica con `notify_error` si falla la carga. Se eliminaron de `utils/imports.js` las funciones `getIdCoin`, `getCoin`, `loadCoins`, `loadbank`, `loadAccountType` (sin consumidores) y el import de `api`. Sin cambios en stores ni en el resto de lógica.
- **Commits:** `feat(services): agregar servicio tipado de catálogos` (`c57b27b`), `refactor(dialog-terminal): usar servicio de catálogos en alta de terminal` (`01534d8`) y `refactor(imports): quitar funciones de catálogo sin uso` (`08b3783`).
- **Pruebas:** `npx vue-tsc --noEmit` (código 0), `npm run lint` (código 0) y búsqueda sin resultados de `api.get`/`api.post` en `utils/imports.js` y `dialog_add_terminal.vue`. Sin prueba en navegador.
- **Riesgos:** el diálogo de terminal ahora muestra notificación de error si fallan los catálogos (antes solo `console.error`). Los componentes que aún usan `useApi()` directo siguen pendientes de migrar en fases posteriores.

### [2026-12-22] — Fase 1: unificar instancia de Axios y tipar useApi
- **Agente:** Buffy (refactor TS, fork `peaje-front`).
- **Archivos:** `src/composables/useApi.js` → `src/composables/useApi.ts` (nuevo); 15 `.vue` con import `composables/useApi.js` → `composables/useApi`; `src/boot/api.js` (eliminado); `src/utils/imports.js` y `src/pages/manage/entity/dialogs_insert/dialog_add_terminal.vue` (importan `api` de `boot/axios`); `AGENT_CONTEXT.md`.
- **Motivo:** había dos instancias de Axios; `boot/api.js` no tenía interceptores y las peticiones de `utils/imports.js` y `dialog_add_terminal.vue` viajaban sin token. `useApi` no estaba tipado.
- **Cambios:** `useApi.ts` define `ApiResponse<T>`, `ApiError`, `ApiRequestConfig<P>` y un método `request<T, P>`; los métodos `fetchData/postData/putData/patchData/deleteData` mantienen el retorno `{ data, error }` y los mismos logs. `fetchData` acepta `params` y `headers` opcionales. Sin cambios en stores ni en lógica de componentes. `boot/axios.ts` no necesitó cambios: el interceptor de refresh sigue igual.
- **Commits:** `refactor(useApi): migrar useApi.js a TypeScript con genéricos` (`c4f2a1e`) y `refactor(axios): unificar instancia eliminando boot/api.js`.
- **Pruebas:** `npx vue-tsc --noEmit` (código 0), `npm run lint` (código 0) y búsqueda sin resultados de `boot/api` en `src/`. No se ejecutó la app en navegador.
- **Riesgos:** las peticiones de `imports.js` y `dialog_add_terminal.vue` ahora envían token; si el backend rechaza el token en esos endpoints, revisar. Los consumidores JS de `useApi` reciben `data` como `unknown` hasta que se tipen (Fase 2/3).

### [2026-12-22] — Auditoría inicial y documentación base
- **Agente:** Arquitecto Senior (auditoría).
- **Archivos:** `README.md` (reescrito), `AGENT_CONTEXT.md` (nuevo), `BEST_PRACTICES_AND_TS_MIGRATION.md` (nuevo).
- **Motivo:** documentar arquitectura actual, crear bitácora de handoff y guía de migración a TypeScript.
- **Pruebas:** revisión estática del código y de configuración; sin cambios de código funcional.
- **Riesgos:** ninguno en runtime (solo documentación).

### [AAAA-MM-DD] — <título>
- **Agente:**
- **Archivos:**
- **Motivo:**
- **Pruebas:**
- **Riesgos:**

---

## 3. Reglas de oro para el siguiente agente

### No tocar sin motivo y autorización explícita

1. **Mantener la convención de nombres**: componentes y vistas `.vue` en PascalCase; módulos `.ts`/`.js` y carpetas en camelCase. Al renombrar, actualiza todos los imports, rutas y etiquetas.
2. **No modificar `src/utils/strings.ts`** de forma masiva: es la fuente de textos; un cambio de clave rompe muchos componentes. Añade claves en inglés, no las elimines ni renombres. Las URLs de API van en `src/config/apiEndpoints.ts` y las constantes de UI en `src/config/ui.ts`.
3. **No cambiar `vueRouterMode: 'hash'`** sin revisar despliegue (los enlaces actuales dependen del `#/`).
4. **No cambiar la lista `boot`** de `quasar.config.ts` (hoy `['axios', 'notify']`) sin entender el orden. La antigua `boot/api.js` fue eliminada en la Fase 1; no crees otra instancia de Axios.
5. **No desactivar** reglas de ESLint ni `vue-tsc` para "hacer pasar" un cambio. Arregla la causa.
6. **No subir `.env`** ni credenciales. `.env` está en `.gitignore` y no está versionado; no añadas secretos nuevos.
7. **No reintroducir** archivos de ejemplo de plantilla (`ExampleComponent`, `EssentialLink`, `exampleStore`) ni `.eslintrc.js`; se eliminaron en Fase 9.
8. **No introducir librerías nuevas** (estado, HTTP, UI, validación) sin aprobación del responsable. Las de test aprobadas son `vitest`, `@vue/test-utils` y `jsdom`.

### Patrones que debes respetar al escribir código nuevo

- Componentes nuevos: Vue 3 `<script setup lang="ts">`, Composition API. Nada de Options API ni mixins.
- Estado global: Pinia con stores tipados (`defineStore` con `state()`, `getters`, `actions` o setup store). Un store por dominio, no un store gigante.
- Peticiones HTTP: **solo** la instancia `api` de `src/boot/axios.ts` (tiene interceptores de token/refresh). No uses `axios` directo en componentes. Para código nuevo, crea/usa un servicio en `src/services/<dominio>/<recurso>.service.ts`; no llames `api` desde componentes nuevos.
- Errores: los servicios usan `api` y lanzan el error; en el componente o composable captúralo con `try/catch`, normaliza el error y notifica con `$q.notify`/`useNotify()`. Nunca dejes un error solo en `console.error`.
- Notificaciones: `useNotify()` o `useQuasar().notify`.
- Textos: claves en `STRINGS` (`src/utils/strings.ts`). URLs de API: claves en `API_ENDPOINTS` (`src/config/apiEndpoints.ts`). Constantes de UI: `UI` (`src/config/ui.ts`).
- Roles y permisos: un nodo de `navigation.ts`, una ruta (`RouteMeta.roles`) o cualquier comprobación usan `roles?: string[]`; el store expone `roles`, `hasRole` y `hasAnyRole`; el menú se genera con `getMenuItems(authStore.roles)`. No asumas que el backend envía roles: si `userInfo` no trae `roles`, el usuario no tiene roles.
- Tests: archivos `*.spec.ts` junto al módulo; importa `describe`, `it`, `expect`, `vi` de `vitest`; mockea `src/boot/axios` o `src/utils/notify/notify` con `vi.mock`/`vi.hoisted`; no montes componentes Quasar (no hay plugin de Quasar en Vitest).
- Validaciones de formulario: reutiliza `validacionesGenerales` / `expRegulares`.
- Tablas: envuelve `TableGeneric.vue`; no crees una `q-table` propia si no hace falta.
- Pestañas de gestión: usa `TabsManager.vue` y agrega cada módulo en `src/config/nomenclatorTabs.ts`, `entityTabs.ts` o `storeTabs.ts`; no crees componentes de pestañas con listas manuales de entidades.
- Colores y tema: usa los tokens de `src/css/app.scss` (`--app-primary`, `--app-secondary`, `--app-surface`, `--app-text-*`, etc.) y las clases `.first-color`, `.second-color`, `.app-toolbar`, `.app-table-header`, `.app-surface-alt`, `.app-drawer`; no escribas colores fijos en componentes.
- Iconos de módulos: edita solo `src/utils/utilsIcons.ts`; el menú, las rutas y los breadcrumbs lo usan.
- Formato: Prettier (`singleQuote`, `printWidth: 100`), 2 espacios, punto y coma al final de sentencias (el código actual lo usa en JS/TS).
- Imports: respeta los alias configurados (`src`, `utils`, `composables`, `layouts`, `components`, `viewsManage`). No inventes alias nuevos sin añadirlos en `quasar.config.ts`.
- Toca lo mínimo: no refactorices archivos ajenos al encargo ni reformatees masivamente (crea diffs enormes).

### Cómo probar tus cambios

1. `npm run lint` (ESLint sobre `src/**/*.{js,ts,vue}`; los avisos de `no-explicit-any` no fallan pero no deben crecer).
2. `npm run typecheck` (equivale a `npx vue-tsc --noEmit`).
3. `npm test` (Vitest, 19 pruebas).
4. `npm run dev` y verifica manualmente la pantalla afectada:
   - Login → menú → módulo → tabla carga datos → alta → edición → baja → exportación (si aplica) → detalle.
   - Errores: provoca un fallo de API (URL inválida o sin token) y confirma que aparece notificación y no se queda en spinner.
5. `npm run build` antes de entregar (debe compilar).
6. Si añades lógica no trivial (servicios, transforms, guards, roles), escribe un test mínimo junto al módulo y documenta en el Log cómo lo probaste.

---

## 4. Deuda técnica conocida

Prioridad: **Alta** = riesgo de fallo/seguridad; **Media** = mantenibilidad; **Baja** = limpieza.

### Arquitectura y código

| Prio | Problema | Evidencia / ubicación | Acción sugerida |
|---|---|---|---|
| Resuelta | Dos instancias Axios; `src/boot/api.js` sin interceptores de token | `boot/api.js`, usado por `utils/imports.js` | Resuelto en Fase 1: `api.js` eliminado; todos usan `boot/axios.ts` |
| Resuelta | Componentes gigantes con lógica de 10 entidades | `TabsNomenclator.vue` (954 líneas), `TabsEntity.vue` (630), `TabsStore.vue` (487) | Resuelto en refactor pre-Fase 7: `TabsManager.vue`, `useTabsManager.ts`, `src/types/tabs.ts` y configuración en `src/config/*Tabs.ts` |
| Alta | Duplicación de lógica CRUD en ~60 componentes add/update/table | `pages/manage/**/{add,table,update}` | Extraer `useCrudTable`, `useCrudForm` o fábrica de columnas/servicios |
| Resuelta | `.env` sin versionar pero fuera de `.gitignore` | `.env`, `.gitignore` | Resuelto en Fase 9: `.env` en `.gitignore`; nunca estuvo versionado |
| Resuelta | Componentes de almacén seguían llamando a la API con `useApi()` | Componentes de `pages/manage/store` | Resuelto en Fase 7: servicios tipados de almacén; sin `useApi` ni `CheckField` en `store/` |
| Resuelta | Tablas de almacén cargaban todos los registros | Las 4 tablas de almacén | Resuelto en Fase 7: `useServerTable` con búsqueda y paginación en servidor |
| Resuelta | Catálogos por `api.get` directo fuera de servicios | `utils/imports.js` y `dialog_add_terminal.vue` | Resuelto en Fase 2: `CatalogoService` tipado; `imports.js` sin HTTP; funciones sin uso eliminadas |
| Resuelta | Consumidores JS de `useApi` sin genéricos: `data` queda como `unknown` | Componentes `.vue` usando `useApi` | Resuelto en Fase 8: ningún componente usa `useApi`; `useApi.ts` queda sin consumidores y se puede retirar en Fase 9 |
| Resuelta | `STRINGS` mezcla etiquetas, URLs de API, estilos y configuración | `src/utils/string.js` | Resuelto en pre-Fase 9: `src/utils/strings.ts`, `src/config/apiEndpoints.ts` y `src/config/ui.ts` |
| Resuelta | Lógica de rutas repetida: 26 rutas apuntan al mismo `ContentPage.vue` | `router/routes.ts` | Resuelto en pre-Fases: `getModuleRoutes()` genera las rutas desde `config/navigation.ts` |
| Resuelta | Menú jerárquico definido a mano en `MainLayout.vue` (~330 líneas) con ids que deben coincidir con rutas | `MainLayout.vue` | Resuelto en pre-Fases: menú y rutas comparten `NAVIGATION` en `src/config/navigation.ts` |
| Media | Eliminación y detalles repartidos en mapas por entidad | `deleteResource.service.ts` (`DELETE_SERVICES`), `UtilsDelete.ts`, `detailsConfig.ts` | Registro único de entidades (key, service, labelField, icon, details); en Fase 8 el borrado ya usa `DELETE_SERVICES` |
| Resuelta | `recepcion-tarjeta-producida`, `salida-tarjeta-producida` y `visualizar_movimientos_internos` incompletos; `recepcion-tarjeta-blanca` sin edición | `routes.ts`, `MainLayout.vue`, `pages/manage/store` | Resuelto en Fase 7: los 3 módulos se retiraron del menú, rutas y `storeTabs.ts`; se agregó `UpdateRecepcionTarjetaBlanca`; queda pendiente implementar los módulos retirados cuando exista el backend |
| Resuelta | Spinner con polling frágil (`setTimeout` 1500 ms + `requestAnimationFrame` + timeout 5 s) | `pages/manage/*/view/content_page.vue` | Resuelto en pre-Fase 9: overlay eliminado; `SkeletonTable` en `TableGeneric` y `TableADT`; barra de progreso con estado real del router |
| Resuelta | Sin tests ni CI | — | Resuelto en Fase 9: Vitest + Vue Test Utils + jsdom y CI en `.github/workflows/ci.yml` (lint, typecheck, tests y build); Fase 10 agregó pruebas de selección y borrado múltiple (28 pruebas) |
| Media | Documentación previa incorrecta (`format` no existe, referencias a `quasar.conf.js`) | `package.json`, README anterior | Corregido en esta auditoría; mantener sincronizado |
| Baja | Imports mezclan alias (`utils/...`, `composables/...`) y rutas `src/...` | Diversos componentes y utilidades | Convención única de import |
| Resuelta | Restos de plantilla y configuración antigua | `.eslintrc.js`, `ExampleComponent.vue`, `EssentialLink.vue`, `exampleStore.ts` | Resuelto en Fase 9: eliminados; `useApi.ts` también se retiró |
| Resuelta | Colores hardcodeados (`#04499c`) y estilos duplicados en componentes | `TableGeneric.vue`, `custom.css` | Resuelto en pre-Fase 9 C: tokens CSS en `src/css/app.scss`; componentes y `custom.css` usan `var(--app-*)` |
| Resuelta | `useNotify` declara funciones `async` sin `await`; sobran `console.log` de depuración | `utils/notify/notify.ts` | Resuelto en Fase 8: funciones síncronas y tipadas, sin logs |

### Notas de diseño (para fase posterior)

- Resuelto en pre-Fase 9 C: tokens de color en `src/css/app.scss` (`--app-primary`, `--app-secondary`, superficies, texto, menú, tablas, barras, skeleton y login) con variante `body.body--dark`. Para cambiar colores, edita solo esos tokens.
- Tipografías muy pequeñas (9–11 px) y clases propias que pisan las de Quasar (`.text-sm`, `.text-md`, `.text-lg`, `.text-xxl`) con `!important`.
- `custom.css` mezcla estilos de componentes, animaciones y utilidades; quedan `!important` en tamaños de fuente y clases duplicadas (`border-box-bank`, `border-box-bank-box-small`).
- Diálogos con anchos en línea (`style="width: 600px"`) además de las clases `dialog-*`.
- Quedan colores fijos de Quasar en botones/inputs (`color="blue-8"`) y `text-green-10` en los breadcrumbs de `TableADT`; el resto del tema se controla con tokens.

### Seguridad y calidad

| Prio | Problema | Acción sugerida |
|---|---|---|
| Resuelta en front | Sin autorización por roles: cualquier usuario autenticado accede a todos los módulos | Resuelto en Fase 9: `roles` en `AuthUser`, `NavigationNode` y `RouteMeta`, guard y menú filtrado; falta que el backend envíe `roles` y declarar los roles en `navigation.ts` |
| Media | Tokens en `localStorage` (vulnerable a XSS) | Evaluar cookies `HttpOnly` o mitigar XSS; como mínimo, CSP |
| Media | ESLint con reglas `no-unsafe-*`, `no-floating-promises` y `no-misused-promises` desactivadas; 175 avisos de `no-explicit-any` | Quitar los `any` y activar esas reglas de forma progresiva |
| Resuelta | `strict`, `noUnusedLocals`/`noUnusedParameters` desactivados | Resuelto en Fase 9: activos en `tsconfig.json` y `quasar.config.ts` |
| Baja | Sin declaración de tipos de `import.meta.env` | Añadir `ImportMetaEnv` en `src/env.d.ts` |
