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
    ref="tableGeneric"
  >
  </BaseTable>
</template>

<script setup lang="ts">
//******* Importaciones *******
import { ref } from 'vue';
import type { QTableColumn } from 'quasar';
import { STRINGS } from 'utils/string.js';
import imports from 'src/utils/imports.js';
import BaseTable from 'src/components/shared/table/TableGeneric.vue';
import { FormaDePagoService } from 'src/services/manage/formaDePago.service';
import type { FormaDePago } from 'src/types/formaDePago';
import { useServerTable } from 'src/composables/useServerTable';

// ******* Variables *******
const title = ref(imports.JoinCamelCase(STRINGS.formaDePagoLowercaseURL).toLowerCase());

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
} = useServerTable<FormaDePago>(FormaDePagoService.list, () => props.TextSearch, emit);

const columns: QTableColumn<FormaDePago>[] = [
  {
    name: 'descripcion',
    required: true,
    label: STRINGS.descripcion,
    align: 'left',
    field: (row) => row.descripcion,
    format: (val) => `${val}`,
    sortable: true,
  },
  {
    name: 'nomenclador',
    align: 'left',
    label: STRINGS.nomenclador_formas_pago,
    field: (row) => row.nomenclador,
    sortable: true,
  },
  {
    name: 'detalles',
    align: 'left',
    label: STRINGS.detalles_formas_pago,
    field: (row) => row.detalles,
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
