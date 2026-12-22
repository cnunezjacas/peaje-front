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
    searchTerm="props.TextSearch"
    @onBlockTabs="BlockTabs"
    @seleccionado="DataSelected"
    icon="bi-car-front"
    ref="tableGeneric"
  >
  </BaseTable>
</template>

<script setup>
//******* Importaciones *******
import { ref, computed, onBeforeMount } from 'vue';
import { STRINGS } from 'utils/string.js';
import { useApi } from 'src/composables/useApi';
import imports from 'src/utils/imports.js';
import BaseTable from 'src/components/shared/table/TableGeneric.vue';
import { useNotify } from 'src/utils/notify/notify.js';

/* =================================================== */
/*  ===== DECLARACIONES REF ===== */
/* =================================================== */
const { /*notify_success, notify_warning,*/ notify_error } = useNotify();

// ******* Variables *******
const title = ref(STRINGS.vehiculosLowercase.toLowerCase());
const rows = ref([]);
const separator = ref('vertical');
const numberForPage = imports.getNumberForPage();
const tableGeneric = ref([]);
const isLoading = ref(true);
// 🔥 Inicializar el composable
const { fetchData } = useApi();

// Props
const props = defineProps({
  TextSearch: String,
});

/* Detalles de las columnas de la tabla, referencias de los nombres de las columnas de la tabla en BD */
const columns = [
  {
    name: 'nombre',
    required: true,
    label: STRINGS.name,
    align: 'left',
    field: (rows) => rows.nombre,
    format: (val) => `${val}`,
    sortable: true,
  },
  {
    name: 'codigo',
    align: STRINGS.TableAlign,
    label: STRINGS.code,
    field: (rows) => rows.codigo,
    sortable: true,
  },
  {
    name: 'tasa',
    align: STRINGS.TableAlign,
    label: STRINGS.tasa_de_peajes,
    field: (rows) => rows.tasa,
    format: (val) => `${val} $`,
    sortable: true,
  },
  {
    name: 'nomenclador',
    align: STRINGS.TableAlign,
    label: STRINGS.nomenclator,
    field: (rows) => rows.nomenclador,
    sortable: true,
  },
];

//******* Funciones *******

/**
 * Función encargada de cargar los datos de la tabla
 */
const InitDataTable = async () => {
  isLoading.value = true;
  const { data, error } = await fetchData(STRINGS.urlApiVehiculo);

  if (error) {
    console.error(STRINGS.errorFetch, error);
    notify_error(STRINGS.loadingTablesError);
    return false;
  } else {
    rows.value = data.data || [];
  }

  isLoading.value = false;
  return true;
};

// Reacción a cambios en TextSearch
const filteredRows = computed(() => {
  if (!props.TextSearch) {
    return rows.value;
  }
  const searchTerm = props.TextSearch.toLowerCase();
  return rows.value.filter((row) => {
    return (
      row.nombre.toLowerCase().includes(searchTerm) ||
      String(row.codigo).toLowerCase().includes(searchTerm)
    );
  });
});

const emit = defineEmits(['onBlockTabs', 'onSelected']);

/* Función destinada a emit un evento que hablita/desabilita los tabs [Add,Editar,Delete ... ect] */
const BlockTabs = (value) => {
  if (value) {
    emit('onBlockTabs', true);
  } else {
    emit('onBlockTabs', false);
  }
};

/* Función destinada a recibir de template BaseTable los valores de la fila seleccionada en la tabla */
const DataSelected = (row) => {
  // Puede ser null si se deseleccionó
  if (row && row._id) {
    // ✅ Emitir el objeto completo hacia el padre
    emit('onSelected', row);
  } else {
    // Opcional: emitir null para que el padre sepa que no hay selección
    emit('onSelected', null);
  }
};
/**
 * Función encargada actualizar los datos de la tabla
 */
const UpdateTable = async () => {
  tableGeneric.value.selectedRows = [];
  BlockTabs(true);
  return await InitDataTable();
};
/**
 * Función encargada de limpiar los datos capturados en la selección
 */
const EmptySelected = () => {
  tableGeneric.value.selectedRows = [];
};

//******* Métodos *******
/**
 * Método encargado de realizar operaciones, previo de que el componente sea montado en el DOM
 */
onBeforeMount(() => {
  InitDataTable();
});

//Exponer Funciones y Métodos a Template Padre
defineExpose({
  UpdateTable,
  EmptySelected,
});
</script>
