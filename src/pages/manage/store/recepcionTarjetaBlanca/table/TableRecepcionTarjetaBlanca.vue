<template>
  <BaseTable
    :title="title"
    :Loading="isLoading"
    :filteredRows="filteredRows"
    :columns="columns"
    row-key="id"
    :no-data-label="STRINGS.noDataAvailable"
    :separator="separator"
    :rows-per-page-options="numberForPage"
    :rows-per-page-label="STRINGS.pageNumberLabel"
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
import { STRINGS } from 'src/utils/strings';
import BaseTable from 'src/components/shared/table/TableGeneric.vue';
import { RecepcionTarjetaBlancaService } from 'src/services/manage/recepcionTarjetaBlanca.service';
import type { RecepcionTarjetaBlanca } from 'src/types/recepcionTarjetaBlanca';
import { useServerTable } from 'src/composables/useServerTable';

const title = ref(STRINGS.whiteCardReceptionTitle.toUpperCase());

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
    label: STRINGS.number,
    align: 'left',
    field: (row) => row.numero || '',
    sortable: true,
  },
  {
    name: 'fecha',
    label: STRINGS.date,
    align: 'left',
    field: (row) => (row.fecha ? new Date(row.fecha).toLocaleDateString() : '-'),
    sortable: true,
  },
  {
    name: 'producto',
    label: STRINGS.product,
    align: 'left',
    field: (row) => row.producto?.codigo || '-',
    sortable: true,
  },
  {
    name: 'cantidad',
    label: STRINGS.amount,
    align: 'left',
    field: (row) => row.cantidad ?? '',
    sortable: true,
  },
  {
    name: 'proveedor',
    label: STRINGS.supplier,
    align: 'left',
    field: (row) => row.proveedor?.nombre || '-',
    sortable: true,
  },
  {
    name: 'existencias',
    label: STRINGS.inventory,
    align: 'left',
    field: (row) => row.existencias ?? '',
    sortable: true,
  },
  {
    name: 'no_factura',
    label: STRINGS.invoiceNumber,
    align: 'left',
    field: (row) => row.no_factura || '-',
    sortable: true,
  },
  {
    name: 'registrado',
    label: STRINGS.registered,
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
void tableGeneric;
</script>
