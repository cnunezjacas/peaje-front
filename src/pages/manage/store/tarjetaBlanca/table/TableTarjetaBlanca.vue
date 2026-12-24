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
    icon="bi-credit-card-2-front"
    ref="tableGeneric"
  >
  </BaseTable>
</template>

<script setup lang="ts">
/**
 * @module TableTarjetaBlanca
 * @description Tabla de tarjetas blancas con paginación y búsqueda en servidor.
 */

import { ref } from 'vue';
import type { QTableColumn } from 'quasar';
import { STRINGS } from 'src/utils/strings';
import BaseTable from 'src/components/shared/table/TableGeneric.vue';
import { TarjetaBlancaService } from 'src/services/manage/tarjetaBlanca.service';
import type { TarjetaBlanca } from 'src/types/tarjetaBlanca';
import { useServerTable } from 'src/composables/useServerTable';

/* =================================================== */
/*  ===== DECLARACIONES Y COMPOSABLES ===== */
/* =================================================== */
const title = ref(STRINGS.whiteCardTitle.toUpperCase());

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
} = useServerTable<TarjetaBlanca>(TarjetaBlancaService.list, () => props.TextSearch, emit);

const columns: QTableColumn<TarjetaBlanca>[] = [
  {
    name: 'codigo',
    label: STRINGS.code,
    align: 'left',
    field: (row) => row.codigo || '',
    sortable: true,
  },
  {
    name: 'balance',
    label: STRINGS.balance,
    align: 'left',
    field: (row) => row.balance ?? '',
    sortable: true,
  },
  {
    name: 'sam',
    label: STRINGS.sam,
    align: 'left',
    field: (row) => (row.sam ? '✅' : '❌'),
    sortable: true,
  },
  {
    name: 'descripcion',
    label: STRINGS.description,
    align: 'left',
    field: (row) => row.descripcion || '-',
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
