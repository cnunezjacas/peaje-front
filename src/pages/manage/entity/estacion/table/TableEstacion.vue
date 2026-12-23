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
    icon="location_city"
    ref="tableGeneric"
  >
  </BaseTable>
</template>

<script setup lang="ts">
/**
 * @module TableEstacion
 * @description Componente de tabla para gestionar estaciones de peaje
 * Muestra listado con datos populados: provincia, municipio y cuentas bancarias (CUC/CUP)
 * Soporta búsqueda, selección de filas y paginación en servidor
 */
import { ref } from 'vue';
import type { QTableColumn } from 'quasar';
import { STRINGS } from 'utils/string.js';
import imports from 'src/utils/imports.js';
import BaseTable from 'src/components/shared/table/TableGeneric.vue';
import { EstacionService } from 'src/services/manage/estacion.service';
import type { Estacion } from 'src/types/estacion';
import { useServerTable } from 'src/composables/useServerTable';

/* =================================================== */
/*  ===== DECLARACIONES Y COMPOSABLES ===== */
/* =================================================== */
const title = ref(STRINGS.estacionesLowercase.toLowerCase());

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
} = useServerTable<Estacion>(EstacionService.list, () => props.TextSearch, emit);

/**
 * Definición de columnas de la tabla
 * Usa funciones para acceder a propiedades anidadas de datos populados
 */
const columns: QTableColumn<Estacion>[] = [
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
    name: 'provincia',
    align: 'left',
    label: STRINGS.name_provincia,
    field: (row) => row.provincia?.nombre || '',
    sortable: true,
  },
  {
    name: 'municipio',
    align: 'left',
    label: STRINGS.name_municipio,
    field: (row) => row.municipio?.nombre || '',
    sortable: true,
  },
  /* {
    name: 'direccion',
    align: 'left',
    label: STRINGS.direccion_estacion,
    field: 'direccion',
    sortable: true,
  }, */
  {
    name: 'nit',
    align: 'left',
    label: 'Nit',
    field: (row) => row?.nit || '',
    sortable: true,
  },
  {
    name: 'cuentaCup',
    align: 'left',
    label: imports.capitalizeWords(STRINGS.cuentaLowercase) + ' ' + STRINGS.CUP,
    field: (row) => row.cuentaCup?.numero || '',
    sortable: true,
  },
  {
    name: 'cuentaCuc',
    align: 'left',
    label: imports.capitalizeWords(STRINGS.cuentaLowercase) + ' ' + STRINGS.CUC,
    field: (row) => row.cuentaCuc?.numero || '',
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
