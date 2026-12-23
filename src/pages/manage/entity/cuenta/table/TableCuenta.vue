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
    icon="bi-person-lines-fill"
    ref="tableGeneric"
  >
  </BaseTable>
</template>

<script setup lang="ts">
/**
 * @module TableCuenta
 * @description Componente de tabla para gestionar cuentas bancarias
 * Muestra listado con datos populados: banco y tipo de cuenta
 * Soporta búsqueda, selección de filas y paginación en servidor
 */

import { ref } from 'vue';
import type { QTableColumn } from 'quasar';
import { STRINGS } from 'utils/string.js';
import BaseTable from 'src/components/shared/table/TableGeneric.vue';
import { CuentaService } from 'src/services/manage/cuenta.service';
import type { Cuenta } from 'src/types/cuenta';
import { useServerTable } from 'src/composables/useServerTable';

/* =================================================== */
/*  ===== DECLARACIONES Y COMPOSABLES ===== */
/* =================================================== */
const title = ref(STRINGS.cuentaLowercase.toLowerCase());

/**
 * Props del componente
 * @property {string} TextSearch - Término de búsqueda para filtrar filas
 */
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
} = useServerTable<Cuenta>(CuentaService.list, () => props.TextSearch, emit);

/**
 * Configuración de columnas de la tabla
 * Usa funciones para acceder a propiedades anidadas de datos populados
 * Campos: titular, número, banco (código) y tipo de cuenta (código)
 */
const columns: QTableColumn<Cuenta>[] = [
  {
    name: 'titular',
    required: true,
    label: STRINGS.titular,
    align: 'left',
    field: (row) => row.titular || '',
    sortable: true,
  },
  {
    name: 'numero',
    align: 'left',
    label: STRINGS.cuenta,
    field: (row) => row.numero || '',
    sortable: true,
  },
  {
    name: 'banco',
    align: 'left',
    label: STRINGS.bancoCuenta,
    field: (row) => row.banco?.codigo || '',
    sortable: true,
  },
  {
    name: 'tipo',
    align: 'left',
    label: STRINGS.tipoCuenta,
    field: (row) => row.tipo?.codigo || '',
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
