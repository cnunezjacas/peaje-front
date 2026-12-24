<template>
  <div class="skeleton-table" role="status" aria-busy="true" :aria-label="STRINGS.loading">
    <div class="skeleton-table__header">
      <span
        v-for="col in columns"
        :key="`header-${col}`"
        class="skeleton-block skeleton-block--header"
      />
    </div>

    <div v-for="row in rows" :key="`row-${row}`" class="skeleton-table__row">
      <span
        v-for="col in columns"
        :key="`cell-${row}-${col}`"
        class="skeleton-block skeleton-block--cell"
        :style="{ width: cellWidth(row, col) }"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * Esqueleto genérico de tabla.
 * Muestra la forma de una tabla (encabezado y filas) sin revelar columnas ni datos
 * mientras se cargan los datos reales. Se adapta al tema claro y oscuro.
 */
import { STRINGS } from 'src/utils/strings';

withDefaults(
  defineProps<{
    rows?: number;
    columns?: number;
  }>(),
  {
    rows: 6,
    columns: 4,
  },
);

const WIDTHS = [42, 58, 36, 50, 64];

const cellWidth = (row: number, col: number): string =>
  `${WIDTHS[(row + col * 2) % WIDTHS.length]}%`;
</script>

<style scoped>
.skeleton-table {
  min-height: 300px;
  padding-top: 4px;
}

.skeleton-table__header {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 40px;
  margin-bottom: 6px;
  padding: 0 12px;
  border-radius: 4px;
  background-color: rgba(4, 73, 156, 0.18);
}

.skeleton-table__row {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 42px;
  padding: 0 12px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
}

.skeleton-block {
  display: block;
  flex: 0 0 auto;
  border-radius: 4px;
  background: linear-gradient(
    90deg,
    rgba(0, 0, 0, 0.07) 25%,
    rgba(0, 0, 0, 0.14) 37%,
    rgba(0, 0, 0, 0.07) 63%
  );
  background-size: 400% 100%;
  animation: skeleton-shimmer 1.4s ease infinite;
}

.skeleton-block--header {
  width: 100%;
  height: 10px;
  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0.25) 25%,
    rgba(255, 255, 255, 0.5) 37%,
    rgba(255, 255, 255, 0.25) 63%
  );
  background-size: 400% 100%;
}

.skeleton-block--cell {
  height: 12px;
}

body.body--dark .skeleton-table__header {
  background-color: rgba(255, 255, 255, 0.08);
}

body.body--dark .skeleton-table__row {
  border-bottom-color: rgba(255, 255, 255, 0.08);
}

body.body--dark .skeleton-block--cell {
  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0.08) 25%,
    rgba(255, 255, 255, 0.16) 37%,
    rgba(255, 255, 255, 0.08) 63%
  );
  background-size: 400% 100%;
}

@keyframes skeleton-shimmer {
  0% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0 50%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .skeleton-block {
    animation: none;
  }
}
</style>
