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
    icon="bi-receipt-cutoff"
    ref="tableGeneric"
  >
  </BaseTable>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import type { QTableColumn } from 'quasar';
import { STRINGS } from 'src/utils/strings';
import BaseTable from 'src/components/shared/table/TableGeneric.vue';
import { ComprobanteService } from 'src/services/manage/comprobante.service';
import type { Comprobante } from 'src/types/comprobante';
import { useServerTable } from 'src/composables/useServerTable';

// ******* Variables *******
const title = ref(STRINGS.voucher.toLowerCase());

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
} = useServerTable<Comprobante>(ComprobanteService.list, () => props.TextSearch, emit);

const columns: QTableColumn<Comprobante>[] = [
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
  {
    name: 'valor',
    required: true,
    label: STRINGS.value,
    field: (row) => row.valor,
    align: 'left',
    format: (val) => `${val} $`,
    sortable: true,
  },
  {
    name: STRINGS.currency.toLowerCase(),
    required: true,
    label: STRINGS.currency,
    align: 'left',
    field: (row) => row.moneda?.siglas,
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
