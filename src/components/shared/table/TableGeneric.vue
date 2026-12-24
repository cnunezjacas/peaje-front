<template>
  <div class="q-px-md">
    <!-- Breadcrumbs automáticos basados en la ruta -->
    <div class="flex justify-end padding_minimo">
      <div>
        <AutoBreadcrumbs :icon="props.icon" />
      </div>
    </div>

    <!-- Esqueleto de carga mientras se obtienen los datos -->
    <SkeletonTable
      v-if="props.Loading"
      :columns="Math.min(Math.max(props.columns.length, 2), 5)"
      :rows="6"
    />

    <!-- Tabla principal con scroll virtual y selección única -->
    <q-table
      v-else
      :rows="props.filteredRows ?? []"
      :columns="props.columns"
      :rows-per-page-label="props.rowsPerPageLabel"
      :rows-per-page-options="props.rowsPerPageOptions"
      :no-data-label="props.noDataLabel"
      :row-key="props.rowKey"
      :separator="props.separator"
      selection="single"
      :selected-rows-label="customSelectedLabel"
      v-model:selected="selectedRows"
      @update:selected="onSelectedRowsChange"
      v-model:pagination="pagination"
      @request="onRequest"
      class="shadow-2 custom-horizontal-lines my-sticky-virtscroll-table"
      :virtual-scroll="!props.serverSide"
      table-header-class="app-table-header"
      ref="tableRef"
      flat
      bordered
      :title="props.title"
      dense
    />
  </div>
</template>

<script setup lang="ts">
/**
 * @module TableGeneric
 * @description Componente genérico reutilizable para mostrar tablas de datos
 * basado en q-table de Quasar. Incluye:
 * - Breadcrumbs automáticos basados en la ruta
 * - Esqueleto de carga
 * - Selección única de filas con emisión de eventos
 * - Scroll virtual para grandes volúmenes de datos
 * - Encabezado sticky con diseño personalizado
 */

import { ref, watch } from 'vue';
import AutoBreadcrumbs from 'viewsManage/breadcrumbs/AutoBreadcrumbs.vue';
import SkeletonTable from 'src/components/shared/skeleton/SkeletonTable.vue';

interface TablePagination {
  page: number;
  rowsPerPage: number;
  rowsNumber?: number;
}

interface TableRequest {
  pagination: TablePagination;
}

interface Props {
  title?: string;
  Loading?: boolean;
  columns?: any[];
  rowKey?: string;
  noDataLabel?: string;
  rowsPerPageOptions?: number[];
  rowsPerPageLabel?: string;
  separator?: any;
  breadcrumbsSlot?: boolean;
  searchTerm?: string;
  icon?: string;
  filteredRows?: any[];
  serverSide?: boolean;
  total?: number;
}

const props = withDefaults(defineProps<Props>(), {
  title: '',
  Loading: false,
  columns: () => [],
  rowKey: 'id',
  noDataLabel: '',
  rowsPerPageOptions: () => [10, 15, 20, 50, 0],
  rowsPerPageLabel: '',
  separator: 'vertical',
  breadcrumbsSlot: false,
  searchTerm: '',
  icon: '',
  filteredRows: () => [],
  serverSide: false,
  total: 0,
});

/**
 * Eventos emitidos al componente padre
 * - seleccionado: envía la fila seleccionada o null
 * - onBlockTabs: indica si deben bloquearse/desbloquearse los tabs de acción
 * - request: solicita una página al padre en modo servidor
 */
const emit = defineEmits<{
  seleccionado: [row: any | null];
  onBlockTabs: [blocked: boolean];
  request: [request: { page: number; rowsPerPage: number }];
}>();

/**
 * Refs del componente
 */
const selectedRows = ref<any[]>([]);
const tableRef = ref<any>(null);

/**
 * Estado de paginación de la tabla.
 * En modo servidor (serverSide=true) incluye rowsNumber para que QTable
 * solicite los datos por página mediante el evento request.
 */
const pagination = ref<TablePagination>({
  page: 1,
  rowsPerPage:
    Array.isArray(props.rowsPerPageOptions) && props.rowsPerPageOptions.length > 0
      ? props.rowsPerPageOptions[0]
      : 10,
  rowsNumber: props.serverSide ? props.total : undefined,
});

watch(
  () => props.total,
  (total) => {
    if (props.serverSide) {
      pagination.value = { ...pagination.value, rowsNumber: total };
    }
  },
);

/**
 * Maneja el evento request de QTable en modo servidor.
 * Actualiza la página y emite la nueva consulta al componente padre.
 */
const onRequest = (requestProp: TableRequest) => {
  if (!props.serverSide) return;

  const nextPagination = requestProp.pagination;
  const changed =
    nextPagination.page !== pagination.value.page ||
    nextPagination.rowsPerPage !== pagination.value.rowsPerPage;

  pagination.value = { ...nextPagination, rowsNumber: props.total };

  if (changed) {
    selectedRows.value = [];
    EnableItemsTabs.value = true;
    emit('seleccionado', null);
    emit('onBlockTabs', true);
  }

  emit('request', {
    page: nextPagination.page,
    rowsPerPage: nextPagination.rowsPerPage,
  });
};

/**
 * Reinicia la página actual a 1 (usado, por ejemplo, al cambiar la búsqueda).
 */
const resetPagination = () => {
  if (props.serverSide && pagination.value.page !== 1) {
    pagination.value = { ...pagination.value, page: 1 };
  }
};

/**
 * Estado local para rastrear si los tabs deben estar habilitados
 * true = tabs habilitados (no hay selección)
 * false = tabs bloqueados (hay fila seleccionada)
 */
const EnableItemsTabs = ref(true);

/**
 * Genera el texto personalizado del contador de filas seleccionadas
 * @param count - Número de filas seleccionadas
 * @returns Texto formateado con plurales correctos en español
 */
const customSelectedLabel = (count: number): string => {
  return `${count} fila${count > 1 ? 's' : ''} seleccionada${count > 1 ? 's' : ''}`;
};

/**
 * Manejador del evento de cambio de selección en la tabla
 * Emite la fila seleccionada al padre y actualiza el estado de los tabs
 * @param newSelected - Array con las filas actualmente seleccionadas
 */
const onSelectedRowsChange = (newSelected: any[]) => {
  if (newSelected.length > 0) {
    emit('seleccionado', newSelected[0]);
    EnableItemsTabs.value = false;
    emit('onBlockTabs', EnableItemsTabs.value);
  } else {
    emit('seleccionado', null);
    EnableItemsTabs.value = true;
    emit('onBlockTabs', EnableItemsTabs.value);
  }
};

/**
 * Expone refs y métodos al componente padre
 * - selectedRows: array reactivo de filas seleccionadas
 * - getRows(): función para obtener las filas filtradas actuales
 * - getColumns(): función para obtener la configuración de columnas
 * - resetPagination(): reinicia la página a 1
 */
defineExpose({
  selectedRows,
  getRows: () => props.filteredRows,
  getColumns: () => props.columns,
  resetPagination,
});
</script>

<style lang="sass">
/**
 * Estilos personalizados para la tabla con encabezado sticky
 * - Altura fija para habilitar scroll interno
 * - Encabezado con color verde y posición sticky
 * - Z-index adecuado para mantener el encabezado visible al hacer scroll
 */
.my-sticky-virtscroll-table
  /* height or max-height is important */
  height: 395px

  .q-table__top,
  thead tr:first-child th /* bg color is important for th; just specify one */
    background-color: var(--app-table-header-bg)

  thead tr th
    position: sticky
    z-index: 1

  /* this will be the loading indicator */
  thead tr:last-child th
    /* height of all previous header rows */
    top: 48px

  thead tr:first-child th
    top: 0

  /* prevent scrolling behind sticky top row on focus */
  tbody
    /* height of all previous header rows */
    scroll-margin-top: 48px
</style>
