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
    icon="bi-bank"
    ref="tableGeneric"
  >
  </BaseTable>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import type { QTableColumn } from 'quasar';
import { STRINGS } from 'src/utils/strings';
import BaseTable from 'src/components/shared/table/TableGeneric.vue';
import { BancoService } from 'src/services/manage/banco.service';
import type { Banco } from 'src/types/banco';
import { useServerTable } from 'src/composables/useServerTable';

// ******* Variables *******
const title = ref(STRINGS.management + ' ' + STRINGS.bankKey.toLowerCase());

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
} = useServerTable<Banco>(BancoService.list, () => props.TextSearch, emit);

const columns: QTableColumn<Banco>[] = [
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
    name: 'detalles',
    required: true,
    label: STRINGS.details,
    align: 'left',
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
void tableGeneric;
</script>
