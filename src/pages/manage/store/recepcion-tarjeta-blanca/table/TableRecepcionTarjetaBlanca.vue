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
    icon="bi-inbox"
    :url="STRINGS.urlApiRecepcionTarjetaBlanca"
    ref="tableGeneric"
  >
  </BaseTable>
</template>

<script setup>
import { ref, computed, onBeforeMount } from 'vue';
import { STRINGS } from 'utils/string.js';
import imports from 'src/utils/imports.js';
import BaseTable from 'src/components/shared/table/TableGeneric.vue';
import { useApi } from 'composables/useApi.js';
import { useNotify } from 'src/utils/notify/notify.js';

const { notify_error } = useNotify();

const numberForPage = imports.getNumberForPage();
const rows = ref([]);
const tableGeneric = ref([]);
const isLoading = ref(true);
const separator = ref('vertical');
const title = ref(STRINGS.name_recepcion_tarjeta_blanca.toUpperCase());

const { fetchData } = useApi();

const props = defineProps({
  TextSearch: String,
});

const columns = [
  {
    name: 'numero',
    label: STRINGS.numero_recepcion,
    align: STRINGS.TableAlign,
    field: (row) => row.numero || '',
    sortable: true,
  },
  {
    name: 'fecha',
    label: STRINGS.fecha,
    align: STRINGS.TableAlign,
    field: (row) => (row.fecha ? new Date(row.fecha).toLocaleDateString() : '-'),
    sortable: true,
  },
  {
    name: 'producto',
    label: STRINGS.producto,
    align: STRINGS.TableAlign,
    field: (row) => row.producto?.codigo || '-',
    sortable: true,
  },
  {
    name: 'cantidad',
    label: STRINGS.cantidad,
    align: STRINGS.TableAlign,
    field: (row) => row.cantidad ?? '',
    sortable: true,
  },
  {
    name: 'proveedor',
    label: STRINGS.proveedor,
    align: STRINGS.TableAlign,
    field: (row) => row.proveedor?.nombre || '-',
    sortable: true,
  },
  {
    name: 'existencias',
    label: STRINGS.existencias,
    align: STRINGS.TableAlign,
    field: (row) => row.existencias ?? '',
    sortable: true,
  },
  {
    name: 'no_factura',
    label: STRINGS.no_factura,
    align: STRINGS.TableAlign,
    field: (row) => row.no_factura || '-',
    sortable: true,
  },
  {
    name: 'registrado',
    label: STRINGS.registrado,
    align: STRINGS.TableAlign,
    field: (row) => row.registrado || '-',
    sortable: true,
  },
];

const InitDataTable = async () => {
  isLoading.value = true;
  const { data, error } = await fetchData(STRINGS.urlApiRecepcionTarjetaBlanca);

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

const filteredRows = computed(() => {
  if (!props.TextSearch) {
    return rows.value;
  }
  const searchTerm = props.TextSearch.toLowerCase();
  return rows.value.filter((row) => {
    return (
      (row.numero && row.numero.toLowerCase().includes(searchTerm)) ||
      (row.no_factura && row.no_factura.toLowerCase().includes(searchTerm)) ||
      (row.registrado && row.registrado.toLowerCase().includes(searchTerm)) ||
      (row.producto?.codigo && String(row.producto.codigo).toLowerCase().includes(searchTerm)) ||
      (row.proveedor?.nombre && row.proveedor.nombre.toLowerCase().includes(searchTerm))
    );
  });
});

const emit = defineEmits(['onBlockTabs', 'onSelected']);

const BlockTabs = (value) => {
  emit('onBlockTabs', !!value);
};

const DataSelected = (row) => {
  if (row && row.id) {
    emit('onSelected', row);
  } else {
    emit('onSelected', null);
  }
};

const UpdateTable = async () => {
  tableGeneric.value.selectedRows = [];
  BlockTabs(true);
  return await InitDataTable();
};

const EmptySelected = () => {
  tableGeneric.value.selectedRows = [];
};

const init = async () => {
  return await InitDataTable();
};

onBeforeMount(() => {
  InitDataTable();
});

defineExpose({
  UpdateTable,
  EmptySelected,
  rows,
  filteredRows,
  columns,
  init,
});
</script>
