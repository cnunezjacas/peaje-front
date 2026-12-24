<template>
  <div class="q-px-md">
    <div class="flex justify-between padding_minimo">
      <div class="text-center second-color rounded-borders my-cell">
        <p class="text-tittle-table">
          {{ STRINGS.management }} {{ STRINGS.workAreaTitle.toLowerCase() }}
        </p>
      </div>

      <div>
        <q-breadcrumbs>
          <q-breadcrumbs-el class="text-green-10" label="Inicio" icon="home" />
          <q-breadcrumbs-el class="text-green-10" :label="STRINGS.management" icon="folder" />

          <q-breadcrumbs-el :label="Titulo" :icon="UtilsIcons(STRINGS.workAreaKey)" />
        </q-breadcrumbs>
      </div>
    </div>
    <!-- Esqueleto de carga mientras se obtienen los datos -->
    <SkeletonTable v-if="isLoading" :rows="4" :columns="2" />
    <!-- Mostrar la tabla cuando no está cargando -->

    <q-table
      v-else
      class="shadow-2 custom-horizontal-lines"
      table-header-class="app-table-header"
      ref="tableAddProvincia"
      :rows-per-page-label="STRINGS.rowsPerPageLabel"
      :rows="row"
      :columns="columns"
      :rows-per-page-options="numberForPage"
      :no-data-label="STRINGS.noDataAvailable"
      row-key="_id"
      :separator="separator"
      selection="single"
      v-model:selected="selectedRows"
      @update:selected="onSelectedRowsChange"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onBeforeMount } from 'vue';
import type { QTableColumn } from 'quasar';
import { STRINGS } from 'src/utils/strings';
import SkeletonTable from 'src/components/shared/skeleton/SkeletonTable.vue';
//import api from 'src/axios.js'
import imports from 'src/utils/imports';
import { UtilsIcons } from 'src/utils/utilsIcons';

// Datos
const numberForPage = imports.getNumberForPage();
//Spinner Carga Datos
const isLoading = ref(true);
const Titulo = ref('');

const columns: QTableColumn[] = [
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
    name: 'codigo',
    align: 'left',
    label: STRINGS.code,
    field: 'codigo',
    sortable: true,
  },
];

const row = [
  {
    nombre: 'Area de Trabajo 1',
    codigo: 'DSGRTS',
    _id: '12345678',
  },
];

onBeforeMount(() => {
  //InitDataTable()
  isLoading.value = false;
  Titulo.value = imports.JoinCamelCase(STRINGS.workAreaKey);
});

//const rows = ref([])
const separator = ref<'vertical' | 'horizontal' | 'cell' | 'none'>('vertical');
const selectedRows = ref([]);

// Props
/*const props = defineProps({
  TextSearch: String,
})*/

// Reacción a cambios en TextSearch
/*const filteredRows = computed(() => {
  if (!props.TextSearch) {
    return rows.value
  }
  const searchTerm = props.TextSearch.toLowerCase()
  return rows.value.filter((row) => {
    return (
      row.nombre.toLowerCase().includes(searchTerm) ||
      String(row.codigo).toLowerCase().includes(searchTerm)
    )
  })
})*/

// Emite eventos
const emit = defineEmits(['seleccionado', 'onBlockTabs']);
//Manejador de los botones de la navBottom
const EnableItemsTabs = ref(true);

// Manejador de selección
const onSelectedRowsChange = (newSelected: readonly any[]) => {
  if (newSelected.length > 0) {
    emit('seleccionado', newSelected.length > 0 ? newSelected[0] : null);
    emit('onBlockTabs', (EnableItemsTabs.value = false));
  } else {
    emit('onBlockTabs', (EnableItemsTabs.value = true));
  }
};

/*const UpdateTable = async () => {
  InitDataTable()
  selectedRows.value = []
}*/

// Exponemos `filteredRows` si el padre necesita acceder directamente
/*defineExpose({
  filteredRows,
  UpdateTable,
})*/
</script>
