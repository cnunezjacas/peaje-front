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
    :icon="UtilsIcons(STRINGS.proveedorLowercase)"
    :url="STRINGS.urlApiProveedor"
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
import { UtilsIcons } from 'src/utils/UtilsIcons';

const { notify_error } = useNotify();

const numberForPage = imports.getNumberForPage();
const rows = ref([]);
const tableGeneric = ref([]);
const isLoading = ref(true);
const separator = ref('vertical');
const title = ref(STRINGS.supplier.toUpperCase());

const { fetchData } = useApi();

const props = defineProps({
  TextSearch: String,
});

const columns = [
  {
    name: `${STRINGS.code}`,
    label: STRINGS.code,
    align: STRINGS.TableAlign,
    field: (row) => row.codigo ?? '',
    sortable: true,
  },
  {
    name: `${STRINGS.nombre}`,
    label: STRINGS.nombre,
    align: STRINGS.TableAlign,
    field: (row) => row.nombre ?? '',
    sortable: true,
  },
  /*  {
    name: `${STRINGS.visible}`,
    label: STRINGS.visible,
    align: STRINGS.TableAlign,
    field: (row) => (row.visible ? '✅ Activo' : '❌ Inactivo'),
    sortable: true,
  },
  {
    name: 'created_at',
    label: STRINGS.fecha_creacion ?? 'Creado',
    align: STRINGS.TableAlign,
    field: (row) => (row.created_at ? new Date(row.created_at).toLocaleDateString() : '-'),
    sortable: true,
  }, */
];

const InitDataTable = async () => {
  isLoading.value = true;
  const { data, error } = await fetchData(STRINGS.urlApiProveedor);

  if (error) {
    console.error(STRINGS.errorFetch, error);
    notify_error(STRINGS.loadingTablesError);
    return false;
  } else {
    rows.value = data?.data || data || [];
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
      String(row.codigo).toLowerCase().includes(searchTerm) ||
      (row.nombre && row.nombre.toLowerCase().includes(searchTerm))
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
