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
    icon="bi-credit-card"
    :url="STRINGS.urlApiTarjetaProducida"
    ref="tableGeneric"
  >
  </BaseTable>
</template>

<script setup>
//******* Importaciones *******
import { ref, computed, onBeforeMount } from 'vue';
import { STRINGS } from 'utils/string.js';
import imports from 'src/utils/imports.js';
import BaseTable from 'src/components/shared/table/TableGeneric.vue';
import { useApi } from 'composables/useApi.js';
import { useNotify } from 'src/utils/notify/notify.js';

/* =================================================== */
/*  ===== DECLARACIONES REF ===== */
/* =================================================== */
const { notify_error } = useNotify();

// ******* Variables *******
const numberForPage = imports.getNumberForPage();
const rows = ref([]);
const tableGeneric = ref([]);
const isLoading = ref(true);
const separator = ref('vertical');
const title = ref(STRINGS.name_tarjeta_producida.toUpperCase());

// Inicializar el composable
const { fetchData } = useApi();

// Props
const props = defineProps({
  TextSearch: String,
});

/* Mapas para formatear enums */
const modeloMap = {
  CLIENTE: 'Cliente',
  LLAVE: 'Llave',
  OPERADOR: 'Operador',
};

const categoriaMap = {
  ABONADO: 'Abonado',
  ABONADO_LOCAL: 'Abonado Local',
  EXENTO: 'Exento',
};

/* Detalles de las columnas de la tabla */
const columns = [
  {
    name: `${STRINGS.code}`,
    label: STRINGS.code,
    align: STRINGS.TableAlign,
    field: (row) => row.codigo || '',
    sortable: true,
  },

  {
    name: `${STRINGS.modelo}`,
    label: STRINGS.modelo,
    align: STRINGS.TableAlign,
    field: (row) => modeloMap[row.modelo] || row.modelo || '-',
    sortable: true,
  },
  {
    name: `${STRINGS.categoria}`,
    label: STRINGS.category,
    align: STRINGS.TableAlign,
    field: (row) => categoriaMap[row.categoria] || row.categoria || '-',
    sortable: true,
  },
  {
    name: `${STRINGS.balance}`,
    label: STRINGS.balance,
    align: STRINGS.TableAlign,
    field: (row) => (row.balance != null ? Number(row.balance).toFixed(2) : '0.00'),
    sortable: true,
  },
  {
    name: `${STRINGS.precio_venta}`,
    label: STRINGS.precio_venta,
    align: STRINGS.TableAlign,
    field: (row) => (row.precio_venta != null ? Number(row.precio_venta).toFixed(2) : '0.00'),
    sortable: true,
  },
  {
    name: `${STRINGS.moneda}`,
    label: STRINGS.currency,
    align: STRINGS.TableAlign,
    field: (row) => row.moneda?.siglas || '-',
    sortable: true,
  },
  {
    name: `${STRINGS.sam}`,
    label: STRINGS.sam,
    align: STRINGS.TableAlign,
    field: (row) => (row.sam ? '✅' : '❌'),
    sortable: true,
  },
  /*  {
    name: `${STRINGS.descripcion}`,
    label: STRINGS.descripcion,
    align: STRINGS.TableAlign,
    field: (row) => row.descripcion || '-',
    sortable: true,
  }, */
];

//******* Funciones *******
/**
 * Función encargada de cargar los datos de la tabla
 */
const InitDataTable = async () => {
  isLoading.value = true;
  const { data, error } = await fetchData(STRINGS.urlApiTarjetaProducida);

  if (error) {
    console.error(STRINGS.errorFetch, error);
    notify_error(STRINGS.loadingTablesError);
    isLoading.value = false;
    return false;
  } else {
    rows.value = data?.data || [];
  }

  isLoading.value = false;
  return true;
};

/**
 * Función encargada de filtrar los datos de la tabla según el criterio de búsqueda
 */
const filteredRows = computed(() => {
  if (!props.TextSearch) {
    return rows.value;
  }
  const searchTerm = props.TextSearch.toLowerCase();
  return rows.value.filter((row) => {
    return (
      String(row.codigo).toLowerCase().includes(searchTerm) ||
      /* (row.descripcion && row.descripcion.toLowerCase().includes(searchTerm)) || */
      (row.modelo && modeloMap[row.modelo]?.toLowerCase().includes(searchTerm)) ||
      (row.categoria && categoriaMap[row.categoria]?.toLowerCase().includes(searchTerm))
    );
  });
});

const emit = defineEmits(['onBlockTabs', 'onSelected']);

/* Función destinada a emitir un evento que habilita/deshabilita los tabs */
const BlockTabs = (value) => {
  if (value) {
    emit('onBlockTabs', true);
  } else {
    emit('onBlockTabs', false);
  }
};

/* Función destinada a recibir de template BaseTable los valores de la fila seleccionada */
const DataSelected = (row) => {
  if (row && row.id) {
    emit('onSelected', row);
  } else {
    emit('onSelected', null);
  }
};

/**
 * Función encargada de actualizar los datos de la tabla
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
 * Inicializa la carga de datos de la tabla
 */
const init = async () => {
  return await InitDataTable();
};

/**
 * Método encargado de realizar operaciones previas a que el componente sea montado
 */
onBeforeMount(() => {
  InitDataTable();
});

//Exponer Funciones y Métodos al Template Padre
defineExpose({
  UpdateTable,
  EmptySelected,
  rows,
  filteredRows,
  columns,
  init,
});
</script>
