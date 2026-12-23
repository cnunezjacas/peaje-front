<template>
  <BaseTable
    :title="title"
    :Loading="isLoading"
    :filteredRows="filteredRows"
    :columns="columns"
    row-key="id"
    :no-data-label="STRINGS.no_data_available"
    :separator="separator"
    :rows-per-page-options="numberForPage"
    :rows-per-page-label="STRINGS.number_of_page"
    :search-term="props.TextSearch"
    :server-side="true"
    :total="total"
    @request="onRequest"
    @onBlockTabs="BlockTabs"
    @seleccionado="DataSelected"
    icon="bi-inbox"
    ref="tableGeneric"
  >
  </BaseTable>
</template>

<script setup lang="ts">
/**
 * @module TableRecepcionTarjetaBlanca
 * @description Tabla de recepciones de tarjeta blanca con paginación y búsqueda en servidor.
 */

import { ref } from 'vue';
import type { QTableColumn } from 'quasar';
import { STRINGS } from 'utils/string.js';
import BaseTable from 'src/components/shared/table/TableGeneric.vue';
import { RecepcionTarjetaBlancaService } from 'src/services/manage/recepcionTarjetaBlanca.service';
import type { RecepcionTarjetaBlanca } from 'src/types/recepcionTarjetaBlanca';
import { useServerTable } from 'src/composables/useServerTable';

const title = ref(STRINGS.name_recepcion_de_tarjeta_blanca.toUpperCase());

const props = defineProps<{
  TextSearch?: string;
}>();

const emit = defineEmits(['onBlockTabs', 'onSelected']);

const {
  numberForPage,
  rows,
  tableGeneric,
  isLoading,
  separator,
  total,
  filteredRows,
  BlockTabs,
  DataSelected,
  onRequest,
  UpdateTable,
  EmptySelected,
  getAllRows,
  init,
} = useServerTable<RecepcionTarjetaBlanca>(
  RecepcionTarjetaBlancaService.list,
  () => props.TextSearch,
  emit,
);

const columns: QTableColumn<RecepcionTarjetaBlanca>[] = [
  {
    name: 'numero',
    label: STRINGS.numero_recepcion,
    align: 'left',
    field: (row) => row.numero || '',
    sortable: true,
  },
  {
    name: 'fecha',
    label: STRINGS.fecha,
    align: 'left',
    field: (row) => (row.fecha ? new Date(row.fecha).toLocaleDateString() : '-'),
    sortable: true,
  },
  {
    name: 'producto',
    label: STRINGS.producto,
    align: 'left',
    field: (row) => row.producto?.codigo || '-',
    sortable: true,
  },
  {
    name: 'cantidad',
    label: STRINGS.cantidad,
    align: 'left',
    field: (row) => row.cantidad ?? '',
    sortable: true,
  },
  {
    name: 'proveedor',
    label: STRINGS.proveedor,
    align: 'left',
    field: (row) => row.proveedor?.nombre || '-',
    sortable: true,
  },
  {
    name: 'existencias',
    label: STRINGS.existencias,
    align: 'left',
    field: (row) => row.existencias ?? '',
    sortable: true,
  },
  {
    name: 'no_factura',
    label: STRINGS.no_factura,
    align: 'left',
    field: (row) => row.no_factura || '-',
    sortable: true,
  },
  {
    name: 'registrado',
    label: STRINGS.registrado,
    align: 'left',
    field: (row) => row.registrado || '-',
    sortable: true,
  },
];

//Exponer Funciones y Métodos a Template Padre
defineExpose({
  UpdateTable,
  EmptySelected,
  rows,
  filteredRows,
  columns,
  init,
  getAllRows,
});
</script>
