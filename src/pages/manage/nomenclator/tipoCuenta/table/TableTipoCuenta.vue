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
    icon="bi-credit-card"
    ref="tableGeneric"
  >
  </BaseTable>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import type { QTableColumn } from 'quasar';
import { STRINGS } from 'src/utils/strings';
import imports from 'src/utils/imports';
import BaseTable from 'src/components/shared/table/TableGeneric.vue';
import { TipoCuentaService } from 'src/services/manage/tipoCuenta.service';
import type { TipoCuenta } from 'src/types/tipoCuenta';
import { useServerTable } from 'src/composables/useServerTable';

// ******* Variables *******
const title = ref(imports.JoinCamelCase(STRINGS.accountTypeKey).toLowerCase());

// Props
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
} = useServerTable<TipoCuenta>(TipoCuentaService.list, () => props.TextSearch, emit);

const columns: QTableColumn<TipoCuenta>[] = [
  {
    name: 'codigo',
    align: 'left',
    label: STRINGS.code,
    field: (row) => row.codigo,
    sortable: true,
  },
  {
    name: 'nombre',
    required: true,
    label: STRINGS.name,
    align: 'left',
    field: (row) => row.nombre,
    format: (val) => `${val}`,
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
