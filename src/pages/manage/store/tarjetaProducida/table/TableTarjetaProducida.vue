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
/**
 * @module TableTarjetaProducida
 * @description Tabla de tarjetas producidas con paginación y búsqueda en servidor.
 */

import { ref } from 'vue';
import type { QTableColumn } from 'quasar';
import { STRINGS } from 'src/utils/strings';
import BaseTable from 'src/components/shared/table/TableGeneric.vue';
import { TarjetaProducidaService } from 'src/services/manage/tarjetaProducida.service';
import type { TarjetaProducida } from 'src/types/tarjetaProducida';
import { useServerTable } from 'src/composables/useServerTable';

/* =================================================== */
/*  ===== DECLARACIONES Y COMPOSABLES ===== */
/* =================================================== */
const title = ref(STRINGS.producedCardTitle.toUpperCase());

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
} = useServerTable<TarjetaProducida>(TarjetaProducidaService.list, () => props.TextSearch, emit);

/* Mapas para formatear enums */
const MODELO_MAP: Record<string, string> = {
  CLIENTE: 'Cliente',
  LLAVE: 'Llave',
  OPERADOR: 'Operador',
};

const CATEGORIA_MAP: Record<string, string> = {
  ABONADO: 'Abonado',
  ABONADO_LOCAL: 'Abonado Local',
  EXENTO: 'Exento',
};

const columns: QTableColumn<TarjetaProducida>[] = [
  {
    name: 'codigo',
    label: STRINGS.code,
    align: 'left',
    field: (row) => row.codigo || '',
    sortable: true,
  },
  {
    name: 'modelo',
    label: STRINGS.model,
    align: 'left',
    field: (row) => MODELO_MAP[row.modelo] || row.modelo || '-',
    sortable: true,
  },
  {
    name: 'categoria',
    label: STRINGS.category,
    align: 'left',
    field: (row) => CATEGORIA_MAP[row.categoria] || row.categoria || '-',
    sortable: true,
  },
  {
    name: 'balance',
    label: STRINGS.balance,
    align: 'left',
    field: (row) => (row.balance != null ? Number(row.balance).toFixed(2) : '0.00'),
    sortable: true,
  },
  {
    name: 'precio_venta',
    label: STRINGS.salePrice,
    align: 'left',
    field: (row) => (row.precio_venta != null ? Number(row.precio_venta).toFixed(2) : '0.00'),
    sortable: true,
  },
  {
    name: 'moneda',
    label: STRINGS.currency,
    align: 'left',
    field: (row) => row.moneda?.siglas || '-',
    sortable: true,
  },
  {
    name: 'sam',
    label: STRINGS.sam,
    align: 'left',
    field: (row) => (row.sam ? '✅' : '❌'),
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
