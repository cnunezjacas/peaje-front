# FASES_MIGRACION.md — Plan de migración a TypeScript de `vialidad-peaje`

> Última actualización: 2026-12-23.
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
| Fase 6 | ⏳ Pendiente | Módulo Entidades (cuenta, estación y diálogos) |
| Fase 7 | ⏳ Pendiente | Módulo Almacén (tarjetas, proveedor, recepción) |
| Fase 8 | ⏳ Pendiente | Componentes compartidos, layouts y utilidades restantes |
| Fase 9 | ⏳ Pendiente | Calidad: tests, CI, roles, TS estricto y limpieza |

Regla acordada: en tablas, `align` usa solo literales `'left' | 'right' | 'center'`, nunca `STRINGS.TableAlign`.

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

---

## Fases por realizar

### Fase 6 — Módulo Entidades (cuenta, estación y diálogos) ⏳
Objetivo: sacar el módulo Entidades de `useApi()` y de la paginación en cliente.

- Tipos nuevos: `src/types/cuenta.ts` y `src/types/estacion.ts` (incluye relaciones `banco`, `tipo`, `provincia`, `municipio`, `cuentaCuc`, `cuentaCup`).
- Servicios con `createCrudService`: `CuentaService` y `EstacionService` (los endpoints backend ya aceptan `search`, `page` y `limit`).
- `TableCuenta.vue` y `TableEstacion.vue` en TS con `useServerTable`, `serverSide`, búsqueda en servidor, `align` literal y `getAllRows`.
- `AddCuenta`, `UpdateCuenta`, `AddEstacion` y `UpdateEstacion` en TS usando servicios; reemplazo de `CheckField` y `CheckBankAccount` por `exists`/servicio. Cargar bancos, tipos de cuenta y provincias con servicios tipados.
- `dialog_add_terminal.vue`, `dialog_add_cliente.vue`, `dialog_add_tramitador.vue`, `dialog_add_operador.vue`, `dialog_add_area_trabajo.vue` y `dialog_add_puntos_de_venta.vue` a TS; conservar su comportamiento actual (los que son avisos "falta implementar" no cambian de lógica).
- `table_ADT.vue` a TS (datos de ejemplo, solo `align` literal y tipos).
- `TabsEntity.vue` y `entity/view/content_page.vue` a TS.
- Revisar límite del backend en estaciones (`limit` máximo 100) frente a la opción "All" de las tablas.
- Verificación: `npx vue-tsc --noEmit` y `npm run lint` en 0; sin `useApi` en `entity/` (salvo que quede algún diálogo sin API).
- Commits atómicos y actualización de `AGENT_CONTEXT.md`.

### Fase 7 — Módulo Almacén ⏳
Objetivo: mismo patrón de servicios y paginación en servidor para tarjetas y proveedor.

- Tipos y servicios: tarjeta blanca, tarjeta producida, proveedor y recepción de tarjeta blanca (el backend ya tiene DTO de consulta con `search`, `page`, `limit`).
- Tablas: `TableTarjetaBlanca`, `TableTarjetaProducida`, `TableProveedor` y `TableRecepcionTarjetaBlanca` con `useServerTable` y `align` literal.
- Altas y ediciones en TS usando servicios (`AddTarjetaBlanca`, `AddTarjetaProducida`, `AddProveedor`, `AddRecepcionTarjetaBlanca`, sus `Update`).
- `tabs_store.vue`, `store/view/content_page.vue` y `dialogAddSalidaTarjetaProducida.vue` a TS.
- Revisar módulos incompletos: `recepcion-tarjeta-producida`, `salida-tarjeta-producida`, `recepcion-tarjeta-blanca/update` y `visualizar_movimientos_internos` (implementar o retirar del menú/rutas).
- Verificación: `npx vue-tsc --noEmit` y `npm run lint` en 0; sin `useApi` en `store/`.
- Commits atómicos y actualización de `AGENT_CONTEXT.md`.

### Fase 8 — Componentes compartidos, layouts y utilidades restantes ⏳
Objetivo: completar la migración a TS y quitar los últimos helpers HTTP antiguos.

- Componentes compartidos: `TableGeneric.vue`, `DialogDetails.vue`, `DeleteGeneric.vue`.
- Layout y navegación: `MainLayout.vue`, `MenuItems.vue`, `treeItems.vue`, `PrincipalNavLeft.vue`.
- Páginas: `IndexPage`, `PageAyuda`, `PageConfiguracion`, `PhoneNumberInput`, `autoBreadcrumbs`, vistas `content_page.vue`.
- Utilidades a TS: `imports.js`, `useTableExport.js`, `notify.js`, `utils_routs.js`, `FilesEntity.js`, `import_files_nomenclador.js`, `import_files_store.js`.
- Sustituir `getNomenclator` por servicios tipados en los diálogos restantes; retirar `CheckField`/helpers `utils_axios` sin uso.
- Importaciones por defecto en `notify.js` y `imports.js`; revisar imports con alias si se unifica la convención.
- Verificación: `npx vue-tsc --noEmit` y `npm run lint` en 0; búsqueda de `useApi` limitada a casos justificados.
- Commits atómicos y actualización de `AGENT_CONTEXT.md`.

### Fase 9 — Calidad, seguridad y limpieza ⏳
Objetivo: cerrar la migración con pruebas y reglas más estrictas.

- Tests con Vitest + Vue Test Utils para servicios y composables (`createCrudService`, `useServerTable`, auth).
- CI: lint + `vue-tsc --noEmit` + build.
- Roles y permisos: `meta.roles`, guard y menú según rol.
- Endurecer TypeScript de forma progresiva: reglas ESLint TS, `strict` y `noUnusedLocals`.
- Sacar `.env` del índice y añadirlo a `.gitignore`; rotar secretos si aplica.
- Eliminar restos de plantilla (`ExampleComponent`, `EssentialLink`, `example-store`, `.eslintrc.js`).
- Separar `STRINGS` en etiquetas, URLs de API y configuración/estilos si se aprueba.
- Actualizar documentación final (`README.md`, `AGENT_CONTEXT.md`).
