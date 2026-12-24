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
    icon="bi-coin"
    ref="tableGeneric"
  >
  </BaseTable>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import type { QTableColumn } from 'quasar';
import { STRINGS } from 'src/utils/strings';
import BaseTable from 'src/components/shared/table/TableGeneric.vue';
import { MonedaService } from 'src/services/manage/moneda.service';
import type { Moneda } from 'src/types/moneda';
import { useServerTable } from 'src/composables/useServerTable';

// ******* Variables *******
const title = ref(STRINGS.currencyKey.toLowerCase());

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
} = useServerTable<Moneda>(MonedaService.list, () => props.TextSearch, emit);

const columns: QTableColumn<Moneda>[] = [
  {
    name: 'siglas',
    align: 'left',
    label: STRINGS.acronym,
    field: (row) => row.siglas,
    sortable: true,
  },
  {
    name: 'nombre',
    required: true,
    label: STRINGS.name,
    align: 'left',
    field: (row) => row.nombre,
    sortable: true,
  },
  {
    name: 'nomenclador',
    align: 'left',
    label: STRINGS.nomenclator,
    field: (row) => row.nomenclador,
    sortable: true,
  },
  {
    name: 'tasa',
    align: 'left',
    label: STRINGS.exchangeRate,
    field: (row) => row.tasa,
    format: (val) => `${val} $`,
    sortable: true,
  },
  {
    name: 'condor',
    align: 'left',
    label: STRINGS.condorId,
    field: (row) => row.condor,
    sortable: true,
  },
  {
    name: 'moneda',
    align: 'left',
    label: STRINGS.baseCurrency,
    field: (row) => row.moneda,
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
