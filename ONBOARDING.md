# ONBOARDING.md — Protocolo de Incorporación para Agentes y Desarrolladores

**Última actualización:** 2026-12-24  
**Propósito:** Este documento establece el protocolo obligatorio para cualquier agente de IA o desarrollador humano que se incorpore al proyecto `peaje-front`.

---

## ⚠️ PROTOCOLO DE ONBOARDING — OBLIGATORIO ANTES DE ESCRIBIR CÓDIGO

Antes de tocar **UNA SOLA LÍNEA** de código, debes leer **COMPLETAMENTE** los siguientes archivos del repositorio, en **ESTE ORDEN EXACTO**:

### 1️⃣ AGENT_CONTEXT.md

**Qué contiene:** Bitácora, estado actual del proyecto, reglas de oro, deuda técnica y patrones que debes respetar.  
**Sección crítica:** Lee la sección **"Reglas de oro para el siguiente agente"** COMPLETA.

### 2️⃣ FASES_MIGRACION.md

**Qué contiene:** Plan de fases de migración a TypeScript.  
**Acción requerida:** Identifica la fase o deuda pendiente (las Fases 0–9 están hechas; ver deuda técnica y próximos pasos en `FASES_MIGRACION.md`).

### 3️⃣ BEST_PRACTICES_AND_TS_MIGRATION.md

**Qué contiene:** Guía de escalabilidad, patrones de diseño y plan detallado de migración a TypeScript.  
**Secciones clave:**

- Sección A: Mejores prácticas (estructura por dominios, capa de servicios, composables)
- Sección B: Plan de migración (configuración, estrategia incremental, ejemplos de código)

### 4️⃣ README.md

**Qué contiene:** Stack tecnológico, estructura de directorios, convenciones de código, flujo de autenticación.

---

## 📋 CHECKPOINT DE ONBOARDING

Después de leer los 4 archivos, **DEBES** responder con un resumen breve (máx. 15 líneas) que confirme:

a) **En qué fase estás continuando el trabajo** (ej: "Fase 7 — Módulo Almacén").  
b) **Qué archivos tocarás en esta sesión** (lista específica).  
c) **Qué validaciones ejecutarás antes de commitear** (comandos exactos).  
d) **Cualquier duda o riesgo que hayas detectado** al leer la documentación.

**Espera mi confirmación antes de empezar a modificar código.**

---

## 🗂️ CONTEXTO DEL REPOSITORIO

- **Nombre del repo:** `peaje-front`
- **Propósito:** Fork dedicado **exclusivamente** al refactor y migración a TypeScript.
- **Repositorio original:** `vialidad-peaje` (NO debe ser tocado durante este refactor).
- **Estado actual:** El agente anterior (Buffy) completó las **Fases 0 a 10**, la normalización de nombres, `TabsManager`, la navegación dinámica, los textos en TypeScript, el skeleton de carga, el tema claro/oscuro con tokens CSS, los iconos centralizados en `src/utils/utilsIcons.ts`, el menú lateral fluido, los tests con Vitest, el CI, los roles/permisos, TypeScript estricto, la limpieza y la selección múltiple con borrado múltiple.
- **Siguiente trabajo:** no hay fase planificada pendiente; revisa los próximos pasos sugeridos en `FASES_MIGRACION.md` y la deuda técnica de `AGENT_CONTEXT.md`, salvo que yo indique otra tarea.
- **Convención de commits:** Conventional Commits en español (ver formato en `AGENT_CONTEXT.md`).
- **Rama actual:** `feature/integrar-modulos` (el usuario revisa y hace push).
- **Textos y configuración:** `src/utils/strings.ts` (textos), `src/config/apiEndpoints.ts` (URLs de API) y `src/config/ui.ts` (constantes de UI). El antiguo `src/utils/string.js` ya no existe.

---

## 🔒 REGLAS DE TRABAJO HEREDADAS (NO NEGOCIABLES)

### 1. Granularidad de Commits

- **Un commit por archivo modificado** cuando el cambio es significativo.
- **Un commit por grupo lógico** cuando varios archivos cambian juntos por la misma razón.
- **NUNCA** un commit gigante al final de la sesión.

### 2. Validaciones Obligatorias Antes de Cada Commit

```bash
npm run lint             # 0 errores (los avisos de no-explicit-any no fallan)
npm run typecheck        # equivale a npx vue-tsc --noEmit, código 0
npm test                 # Vitest, todas las pruebas en verde
npm run build            # compilación exitosa (al menos al cerrar cada fase)
```

=========================================================

Si algo falla, arréglalo ANTES de commitear.

=========================================================

3. Formato de Mensaje de Commit
   <tipo>(<alcance>): <descripción corta>

- Tipos válidos: feat, fix, refactor, chore, docs, style, test, perf

- Ejemplo: feat(store): migrar TableTarjetaBlanca a TypeScript con useServerTable

=========================================================

4. Actualización de AGENT_CONTEXT.md
   Al finalizar cada fase o bloque lógico, actualiza:

- Sección "Registro de Cambios": nueva entrada fechada con archivos tocados, motivo, pruebas y riesgos.

- Sección "Estado Actual": marcar lo completado.

- Sección "Deuda Técnica": actualizar si aparece algo nuevo.

=========================================================

5. Patrones a Respetar (ver AGENT_CONTEXT.md → "Patrones que debes respetar")

- Componentes nuevos: <script setup lang="ts">, Composition API.

- HTTP: solo la instancia api de src/boot/axios.ts.

- Código nuevo: crear/usar servicio en src/services/<dominio>/.

- Tablas: envolver TableGeneric.vue; usar useServerTable si es paginada.

- Pestañas: usar TabsManager.vue + configuración en src/config/\*Tabs.ts.

- Nombres: .vue en PascalCase, .ts/carpetas en camelCase.

- Colores: usar los tokens de `src/css/app.scss` (`--app-*`) y las clases temáticas; no escribir colores fijos.

- Iconos de módulos: editar solo `src/utils/utilsIcons.ts`.
- Roles: `roles?: string[]` en `AuthUser`, `NavigationNode` y `RouteMeta`; usar `authStore.hasRole`/`hasAnyRole` y `getMenuItems(authStore.roles)`.
- Tests: `*.spec.ts` junto al módulo; importar de `vitest`; mockear `src/boot/axios` y notificaciones.
- Tablas y selección: `TableGeneric` emite `seleccionado` con arreglo de filas; el estado de pestañas se calcula con `src/utils/selection.ts` (0 filas: nada; 1 fila: editar/eliminar/detalles; 2+ filas: solo eliminar). El borrado múltiple usa `deleteManyResources` y `DeleteGeneric` acepta fila o arreglo.

=========================================================

6. NO HACER
   ❌ No introducir librerías nuevas sin aprobación.
   ❌ No desactivar reglas de ESLint ni vue-tsc para "hacer pasar" un cambio.
   ❌ No modificar src/utils/strings.ts de forma masiva (añadir claves en inglés, no borrar). Las URLs de API van en src/config/apiEndpoints.ts y las constantes de UI en src/config/ui.ts.
   ❌ No cambiar vueRouterMode: 'hash' ni la lista boot de quasar.config.ts.
   ❌ No subir .env ni credenciales (.env está en .gitignore).
   ❌ No refactorizar archivos ajenos al encargo.

=========================================================

🔄 FLUJO DE TRABAJO POR TAREA
Para cada tarea que te indique:
1 - Muéstrame el plan de archivos a tocar (espera mi OK).

2 - Ejecuta los cambios siguiendo los patrones heredados.

3 - Corre las validaciones (lint + typecheck + test + build).

4 - Haz commit(s) atómicos con mensajes descriptivos.

5 - Actualiza AGENT_CONTEXT.md y commitea ese cambio.

6 - Dame un resumen final con:

    * Archivos modificados

    * Decisiones tomadas

    * Riesgos detectados

    * Siguientes pasos sugeridos

=========================================================

✅ CONFIRMACIÓN

Si entendiste todo, responde ÚNICAMENTE con:

"✅ Onboarding completado. Listo para continuar desde la Fase [X]. Esperando tu APROBACIÓN para la primera tarea."

- NO empieces a modificar código hasta que yo te lo indique explícitamente.

=========================================================

📚 DOCUMENTACIÓN RELACIONADA
AGENT_CONTEXT.md — Bitácora y reglas de oro
FASES_MIGRACION.md — Plan de fases
BEST_PRACTICES_AND_TS_MIGRATION.md — Guía técnica
README.md — Documentación base del proyecto
