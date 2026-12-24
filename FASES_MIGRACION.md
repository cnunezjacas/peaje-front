# FASES_MIGRACION.md — Plan de migración a TypeScript de `vialidad-peaje`

> Última actualización: 2026-12-24 (Fase 10: selección múltiple y borrado múltiple).
> Documento de seguimiento del orden de migración del front (fork `peaje-front`).
> El detalle de cada fase ejecutada está en `AGENT_CONTEXT.md` (sección **Registro de cambios**).

## Resumen

| Fase | Estado | Alcance principal |
|---|---|---|
| Fase 0 | ✅ Hecha | Auditoría y documentación base |
| Fase 1 | ✅ Hecha | Capa HTTP única y `useApi` tipado |
| Fase 2 | ✅ Hecha | Catálogos por servicios tipados |
| Fase 3 | ✅ Hecha | Auth, tokens, store y router tipados |
| Fase 4 | ✅ Hecha | Provincia, utilidades TS y paginación en servidor |
| Fase 5 | ✅ Hecha | Fábrica CRUD y 10 nomencladores paginados en servidor |
| Fase 6 | ✅ Hecha | Módulo Entidades (cuenta, estación y diálogos) |
| Nombres | ✅ Hecho | Normalización de archivos y carpetas a CamelCase/PascalCase |
| Pestañas | ✅ Hecho | `TabsManager` genérico y configuración por módulo (pre-Fase 7) |
| Fase 7 | ✅ Hecha | Módulo Almacén (tarjetas, proveedor, recepción) |
| Fase 8 | ✅ Hecha | Componentes compartidos, layouts, páginas y utilidades restantes |
| Navegación A | ✅ Hecha | Configuración `navigation.ts` y rutas dinámicas |
| Navegación B | ✅ Hecha | Menú dinámico desde configuración y limpieza |
| Pre-Fase 9 A | ✅ Hecha | Textos en TS, URLs/UI separadas, skeleton de carga y tema claro/oscuro |
| Pre-Fase 9 C | ✅ Hecha | Tokens de tema CSS, iconos centralizados en `utilsIcons.ts` y menú lateral fluido |
| Fase 9 | ✅ Hecha | Calidad: tests, CI, roles, TS estricto y limpieza |
| Fase 10 | ✅ Hecha | Selección múltiple en tablas, borrado múltiple, editar/detalles solo con una fila y exportar todos los registros |
| Fase 11 | ⏳ Pendiente | Mejorar el dropdown de usuario, mejorar diseño de la puesta en escena de como se divisa el nombre de usuario y su rol, el tamaño de la imagen del usuario, y mejorar ítems inferiores, añadir un item (Usuarios) para manejar los usuarios del sistema(solo permitido para Admin), dicho modulo debe manejar todos los usuarios, permitir agregar usuarios, activarlos, por ahora solo el rol de Admin, luego se agregaran otros(se debe permitir añadir roles) y decidir a que módulos tendrá acceso dicho rol. 

Reglas acordadas:
- En tablas, `align` usa solo literales `'left' | 'right' | 'center'`, nunca `STRINGS.TableAlign`.
- La opción "All" de las tablas debe traer todos los registros de la tabla consultada (sin límites máximos en los DTO de consulta del backend).

---

## Fases realizadas

### Fase 0 — Auditoría y documentación base ✅
- Auditoría inicial del proyecto.
- Documentos: `README.md` reescrito, `AGENT_CONTEXT.md` (bitácora y handoff), `BEST_PRACTICES_AND_TS_MIGRATION.md` (guía de migración).

### Fase 1 — Capa HTTP unificada y `useApi` tipado ✅
- Una sola instancia `api` en `src/boot/axios.ts`; se eliminó `src/boot/api.js`.
- `useApi` migrado a `.ts` con `ApiResponse<T>`, `ApiError` y `ApiRequestConfig`.
- `utils/imports.js` y `dialog_add_terminal.vue` usan la instancia con interceptores.

### Fase 2 — Catálogos por servicios tipados ✅
- `CatalogoService` (`getMonedas`, `getBancos`, `getTiposCuenta`) con tipos.
- `dialog_add_terminal.vue` usa el servicio; `imports.js` sin llamadas HTTP.
- Se usa `id` de Postgres (con respaldo `_id`).

### Fase 3 — Auth, tokens, store y router tipados ✅
- `src/types/auth.ts` (`AuthUser`, `LoginResponse`, `ChangePasswordPayload`).
- `src/utils/tokenStorage.ts` centraliza los tokens.
- Store `auth` y `AuthService` tipados; `RouteMeta` tipado.
- `boot/axios.ts` lee tokens con `tokenStorage` y conserva el refresh.

### Fase 4 — Provincia, utilidades TS y paginación en servidor ✅
- `ProvinciaService` con `list` paginada (`search`, `page`, `limit`), `create`, `update`, `remove`.
- `detailsConfig.ts`, `UtilsDelete.ts`, `UtilsIcons.ts`, `expresiones_regulares.ts` y `validaciones_generales.ts` migrados a TS.
- `TableGeneric.vue` admite `serverSide`, `total`, evento `request` y `resetPagination`.
- `TableProvincia.vue` en TS, paginada en servidor y con `getAllRows` para exportar.
- `align` normalizado a literales `'left' | 'right' | 'center'`.

### Fase 5 — Fábrica CRUD y 10 nomencladores paginados en servidor ✅
- `createCrudService<T, P, Q>` centraliza `list`, `create`, `update` (PATCH), `remove` y `exists`.
- Tipos y servicios de los 9 nomencladores restantes (`src/types/*.ts`, `src/services/manage/*.service.ts`).
- `useServerTable` centraliza carga, búsqueda con debounce (300 ms), selección, paginación y exportación.
- Las 10 tablas de nomenclador usan servicio, `serverSide`, búsqueda en servidor y `align` literal.
- Las 20 altas/ediciones de nomenclador pasan a `lang="ts"` y usan su servicio (sin `useApi` ni `CheckField`).
- Corrección backend (fuera de este repo): búsqueda de provincia con `CAST(a.codigo AS TEXT) LIKE :search`.

### Fase 6 — Módulo Entidades (cuenta, estación y diálogos) ✅
- Tipos `src/types/cuenta.ts` y `src/types/estacion.ts`; servicios `CuentaService` (con `existsByNumeroBanco`) y `EstacionService` con `createCrudService`.
- `CatalogoService` devuelve monedas, bancos, tipos de cuenta, provincias, organismos y municipios tipados y completos.
- `TableCuenta` y `TableEstacion` en TS con `useServerTable`, búsqueda y paginación en servidor, `align` literal y `getAllRows`.
- Altas y ediciones de cuenta y estación en TS con servicios; `formatCardNumberBank.ts`, `searchIdAccount.ts`; se eliminó `CheckBankAccount.js`.
- Seis diálogos de alta, `TableADT` y `entity/view/ContentPage` a TS; `TabsEntity` a TS y escucha `@onSelected`.
- Backend (fuera de este repo): se quitó `@Max(100)` del `limit` en `query-estaciones.dto.ts` para que "All" traiga todos los registros.

### Fase 7 — Módulo Almacén ✅
- Tipos `src/types/{tarjetaBlanca,tarjetaProducida,proveedor,recepcionTarjetaBlanca}.ts` y servicios `src/services/manage/{tarjetaBlanca,tarjetaProducida,proveedor,recepcionTarjetaBlanca}.service.ts` con `createCrudService`; validación de código/número duplicado desde el servicio.
- Las 4 tablas (`TableTarjetaBlanca`, `TableTarjetaProducida`, `TableProveedor` y `TableRecepcionTarjetaBlanca`) usan `useServerTable`, búsqueda y paginación en servidor, `align` literal y `getAllRows`.
- Altas y ediciones en TS usando servicios y `CatalogoService` (sin `useApi` ni `CheckField`); se agregó `UpdateRecepcionTarjetaBlanca` y se registró en `storeTabs.ts`; `DeleteGeneric` y `UtilsDelete` incluyen la recepción de tarjeta blanca.
- `store/view/ContentPage.vue` pasa a TS.
- Retirados del menú, las rutas y `storeTabs.ts` los módulos incompletos `recepcionDeTarjetaProducida`, `salidaTarjetaProducida` y `visualizarMovimientosInternos` (sin backend); eliminado `DialogAddSalidaTarjetaProducida.vue`. Las claves de `STRINGS` se conservan para implementarlos más adelante.
- Verificación: `npx vue-tsc --noEmit`, `npm run lint` y `npm run build` en 0; sin `useApi` en `store/`. Sin prueba en navegador.

### Normalización de nombres (pre-Fase 7) ✅
- Componentes y vistas `.vue` en PascalCase (`ContentPage.vue`, `TableADT.vue`, `TabsStore.vue`, `TreeItems.vue`, `AutoBreadcrumbs.vue`, `DialogAddAreaTrabajo.vue`, `DialogAddCliente.vue`, `DialogAddOperador.vue`, `DialogAddPuntosDeVenta.vue`, `DialogAddTerminal.vue`, `DialogAddTramitador.vue`, `DialogAddSalidaTarjetaProducida.vue`).
- Carpetas en camelCase (`dialogsDelete`, `dialogsInsert`, `tipoCuenta`, `tarjetaBlanca`, `tarjetaProducida`, `recepcionTarjetaBlanca`, `utilsAxios`, `utilsRoutes`).
- Utilidades `.ts`/`.js` en camelCase (`expresionesRegulares`, `validacionesGenerales`, `importFilesNomenclador`, `importFilesStore`, `filesEntity`, `utilsDelete`, `utilsIcons`, `formatCardNumberBank`, `checkField`, `utilsRoutes`, `exampleStore`).
- Imports, rutas y etiquetas actualizados; `vue-tsc --noEmit` y `npm run lint` en 0.

### Pestañas dinámicas con `TabsManager` (pre-Fase 7) ✅
- `TabsManager.vue` genérico dirigido por configuración; reemplaza a `TabsNomenclator.vue`, `TabsEntity.vue` y `TabsStore.vue`.
- Configuraciones por módulo: `src/config/nomenclatorTabs.ts`, `entityTabs.ts` y `storeTabs.ts`; tipos en `src/types/tabs.ts`.
- Lógica común en `src/composables/useTabsManager.ts`: selección, bloqueo de pestañas, alta, edición, baja, actualización, búsqueda, detalles y exportación.
- Cada ítem declara `routeKey`, componentes de alta/edición/tabla y `refreshMethod` opcional; agregar una entidad requiere solo una entrada de configuración.
- Eliminados los agregadores `importFilesNomenclador.js`, `importFilesStore.js` y `filesEntity.js`.
- Correcciones incluidas: escucha `@onSelected` en todas las tablas y visibilidad de recepción de tarjeta blanca.
- Verificación: `npx vue-tsc --noEmit`, `npm run lint` y `npm run build` en 0.

---

### Fase 8 — Componentes compartidos, layouts y utilidades restantes ✅
- Utilidades a TS: `notify.ts` (síncrono y tipado), `boot/notify.ts`, `utilsRoutes.ts`, `imports.ts` y `useTableExport.ts`; imports sin `.js` en todo `src/`.
- `getNomenclator` y `checkField` eliminados: municipio y comprobante usan `CatalogoService`; `DeleteGeneric` usa `CatalogoService.getMunicipios` y el nuevo `deleteResource` (`DELETE_SERVICES` en `deleteResource.service.ts`).
- Compartidos en TS: `TableGeneric.vue`, `DialogDetails.vue` y `DeleteGeneric.vue`.
- Layouts y navegación en TS: `MenuItems.vue`, `TreeItems.vue` y `PrincipalNavLeft.vue`, con el tipo `MenuItem` (`src/types/menu.ts`).
- Páginas en TS: `AutoBreadcrumbs.vue`, `PhoneNumberInput.vue` y `nomenclator/view/ContentPage.vue`.
- Resultado: todo `.vue` con script usa `lang="ts"`; el único `.js` de `src/` es `utils/string.js`. Sin usos de `useApi` en componentes.
- Verificación: `npx vue-tsc --noEmit`, `npm run lint` y `npm run build` en 0. Sin prueba en navegador.

### Pre-Fase Navegación A — Configuración y rutas dinámicas ✅
- Nuevos `src/types/navigation.ts` y `src/config/navigation.ts` con `NAVIGATION` como fuente única (grupos, subgrupos, separadores y módulos con `id`, `label`, `icon`, `view` y `breadcrumb` opcional) usando las claves existentes de `STRINGS`.
- `getModuleRoutes()` genera las rutas hijas de `MainLayout` con `meta` (breadcrumb, icono `post_add`, `requiresAuth`) y carga diferida del `ContentPage.vue` del dominio (`nomenclator`, `entity`, `store`).
- `src/router/routes.ts` conserva login, inicio, ayuda, configuración y 404; las 22 rutas de módulos salen de la configuración.
- Verificación: `npx vue-tsc --noEmit`, `npm run lint` y `npm run build` en 0.

### Pre-Fase Navegación B — Menú dinámico y limpieza ✅
- `src/layouts/MainLayout.vue` usa `getMenuItems()` en el drawer y en el dropdown; se eliminó el arreglo manual `linksNavLeft` y el uso de `UtilsIcons` en el layout.
- `src/components/PrincipalNavLeft.vue` y `src/layouts/TreeItems.vue` no navegan cuando el item no tiene `id`.
- Resultado: añadir un módulo requiere un nodo en `src/config/navigation.ts` y su entrada en el `*Tabs.ts` del dominio; no se tocan `routes.ts` ni `MainLayout.vue`.
- Verificación: `npx vue-tsc --noEmit`, `npm run lint` y `npm run build` en 0. Sin prueba en navegador.

### Pre-Fase 9 A — Textos en TypeScript, skeleton de carga y tema claro/oscuro ✅
- `src/utils/strings.ts` (184 claves usadas, claves en inglés camelCase, valores en español), `src/config/apiEndpoints.ts` (16 URLs) y `src/config/ui.ts`; se eliminó `src/utils/string.js`.
- Se corrigieron 23 referencias a claves inexistentes que pintaban textos vacíos.
- `SkeletonTable` genérico; `TableGeneric` y `TableADT` lo usan; los 3 `ContentPage.vue` pierden overlay, timers y polling; barra de progreso de rutas con `isRouteLoading`.
- Tema claro/oscuro: `useTheme`, plugin `Dark`, botón en la barra superior y ajustes `body.body--dark` en `app.scss`.
- Verificación: `npx vue-tsc --noEmit`, `npm run lint` y `npm run build` en 0. Sin prueba en navegador.

### Pre-Fase 9 C — Tokens de tema, iconos centralizados y menú lateral ✅
- `src/css/app.scss` define tokens CSS claro/oscuro (`--app-primary`, `--app-secondary`, superficies, texto, menú, tablas, barras, skeleton y login); `custom.css` y los componentes usan `var(--app-*)` en lugar de colores fijos. Clases temáticas: `.first-color`, `.second-color`, `.app-toolbar`, `.app-table-header`, `.app-surface-alt`, `.app-drawer`.
- `src/utils/utilsIcons.ts` es la fuente única de iconos (`MODULE_ICONS`, `UI_ICONS`, `UtilsIcons()`); `navigation.ts` y `AutoBreadcrumbs.vue` lo usan y `meta.icon` sale del nodo de navegación. `TableADT` toma el icono de `workAreaKey`.
- Menú lateral: drawer con logo fijo y menú con scroll interno por rueda sin barra visible; subniveles con transición CSS grid; apertura automática del grupo activo; `PrincipalNavLeft` solo emite `nav-clicked` y `MainLayout` navega; `TreeItems` usa `v-model`.
- `bg-grey-4` y bordes fijos de altas/ediciones se cambiaron por `app-surface-alt` y `var(--app-border-color)`.
- Verificación: `npx vue-tsc --noEmit`, `npx eslint "src/**/*.{js,ts,vue}"` y `npm run build` en 0. Sin prueba en navegador.

---

### Fase 9 — Calidad, seguridad y limpieza ✅
- Vitest + Vue Test Utils + jsdom (`vitest.config.ts`); pruebas de `createCrudService` (incluye fix de paginación anidada `data.meta`), `useServerTable`, store `auth` y `hasAnyRole`.
- CI en `.github/workflows/ci.yml`: `npm ci`, lint, typecheck, tests y build.
- Roles: `AuthUser.roles` opcional, `hasAnyRole` en el store, `roles` en `NavigationNode` y `RouteMeta`, guard que carga el usuario y bloquea rutas sin rol, menú filtrado por rol. Sin roles configurados no cambia el comportamiento.
- TypeScript estricto: `strict`, `noUnusedLocals` y `noUnusedParameters`; ESLint con `no-unused-vars` en error y `no-explicit-any` en aviso; correcciones de tipos en refs, opciones de select y exportación.
- Limpieza: `.env` en `.gitignore`, sin `.eslintrc.js`, sin `ExampleComponent`, `EssentialLink`, `exampleStore` ni `useApi.ts` (sin consumidores).
- Scripts `npm run lint`, `npm run typecheck` y `npm test`; documentación actualizada (`README.md`, `ONBOARDING.md`, `AGENT_CONTEXT.md`).
- Verificación: `npm run lint` (0 errores, 175 avisos de `no-explicit-any`), `npm run typecheck`, `npm test` (19 pruebas) y `npm run build` en 0.

### Fase 10 — Selección múltiple y borrado múltiple ✅
- `TableGeneric` usa `selection="multiple"` y emite `seleccionado` con el arreglo de filas (vacío si no hay); `useServerTable.DataSelected` y `TableProvincia` emiten `onSelected` con arreglo de filas; la selección se limpia al buscar, paginar, refrescar o limpiar.
- `src/utils/selection.ts`: `getSelectionTabState(count)` y `normalizeSelectionRows(selection)`. En `useTabsManager`: sin selección se bloquean Editar, Eliminar y Detalles; con una fila se habilitan los tres; con dos o más solo Eliminar. Agregar, Exportar (todos los registros con `getAllRows`) y Actualizar no dependen de la selección.
- `DeleteGeneric` acepta una fila o varias, muestra confirmación con la cantidad, advierte hijos de provincias seleccionadas y borra con `deleteManyResources` (`deleteResource.service.ts`), que continúa si falla algún elemento y reporta eliminados y fallidos. Claves nuevas en `STRINGS` (`deleteMultipleConfirm`, `deleteMultipleSuccess`, `deletePartialError`, `selectedItems`).
- `TableProvincia` se adaptó al contrato de arreglo; `TableADT` también usa selección múltiple.
- Pruebas nuevas: `src/utils/selection.spec.ts`, `src/services/manage/deleteResource.service.spec.ts` y casos de selección en `useServerTable.spec.ts` (28 pruebas en total).
- Verificación: `npm run lint` (0 errores, 178 avisos de `no-explicit-any`), `npm run typecheck`, `npm test` (28 pruebas) y `npm run build` en 0. Sin prueba en navegador.

---

## Próximos pasos sugeridos (deuda restante)
- Quitar los `any` existentes y activar las reglas `no-unsafe-*`, `no-floating-promises` y `no-misused-promises`.
- Reducir la duplicación CRUD de las altas/ediciones.
- Asignar roles reales en backend y en `src/config/navigation.ts` cuando el negocio los defina.
- Declarar `ImportMetaEnv` en `src/env.d.ts`.
- Revisar tipografías con `!important`, `custom.css` y colores fijos (`blue-8`, `text-green-10`).
