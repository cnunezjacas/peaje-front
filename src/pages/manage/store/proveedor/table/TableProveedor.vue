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
    :icon="UtilsIcons(STRINGS.supplierKey)"
    ref="tableGeneric"
  >
  </BaseTable>
</template>

<script setup lang="ts">
/**
 * @module TableProveedor
 * @description Tabla de proveedores con paginación y búsqueda en servidor.
 */

import { ref } from 'vue';
import type { QTableColumn } from 'quasar';
import { STRINGS } from 'src/utils/strings';
import BaseTable from 'src/components/shared/table/TableGeneric.vue';
import { ProveedorService } from 'src/services/manage/proveedor.service';
import type { Proveedor } from 'src/types/proveedor';
import { useServerTable } from 'src/composables/useServerTable';
import { UtilsIcons } from 'src/utils/utilsIcons';

const title = ref(STRINGS.supplier.toUpperCase());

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
} = useServerTable<Proveedor>(ProveedorService.list, () => props.TextSearch, emit);

const columns: QTableColumn<Proveedor>[] = [
  {
    name: 'codigo',
    label: STRINGS.code,
    align: 'left',
    field: (row) => row.codigo ?? '',
    sortable: true,
  },
  {
    name: 'nombre',
    label: STRINGS.name,
    align: 'left',
    field: (row) => row.nombre ?? '',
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
