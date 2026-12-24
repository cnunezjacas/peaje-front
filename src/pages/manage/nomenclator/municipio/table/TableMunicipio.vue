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
    icon="bi-geo-alt"
    ref="tableGeneric"
  >
  </BaseTable>
</template>

<script setup lang="ts">
//******* Importaciones *******
import { ref } from 'vue';
import type { QTableColumn } from 'quasar';
import { STRINGS } from 'src/utils/strings';
import BaseTable from 'src/components/shared/table/TableGeneric.vue';
import { MunicipioService } from 'src/services/manage/municipio.service';
import type { Municipio } from 'src/types/municipio';
import { useServerTable } from 'src/composables/useServerTable';

// ******* Variables *******
const title = ref(STRINGS.municipality.toLowerCase());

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
} = useServerTable<Municipio>(MunicipioService.list, () => props.TextSearch, emit);

/* Detalles de las columnas de la tabla, referencias de los nombres de las columnas de la tabla en BD */
const columns: QTableColumn<Municipio>[] = [
  {
    name: 'nombre',
    required: true,
    label: STRINGS.name,
    align: 'left',
    field: 'nombre',
    sortable: true,
  },
  {
    name: 'provincia',
    align: 'left',
    label: STRINGS.province,
    field: (row) => row.provincia?.nombre || '',
    sortable: true,
  },
  {
    name: 'codigo',
    align: 'left',
    label: STRINGS.code,
    field: 'codigo',
    sortable: true,
  },
];

//Exponer Funciones y Métodos a Template Padre
defineExpose({
  UpdateTable,
  EmptySelected,
  // DATOS PARA EXPORTACIÓN:
  rows,
  filteredRows,
  columns,
  init,
  getAllRows,
});
void tableGeneric;
</script>
