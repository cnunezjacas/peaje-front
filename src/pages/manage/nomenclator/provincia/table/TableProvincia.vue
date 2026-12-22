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
    icon="bi-geo-alt-fill"
    :url="STRINGS.urlApiProvincia"
    ref="tableGeneric"
  >
  </BaseTable>
</template>

<script setup lang="ts">
//******* Importaciones *******
import { ref, computed, onBeforeMount, onBeforeUnmount, watch } from 'vue';
import type { QTableColumn } from 'quasar';
import { STRINGS } from 'utils/string.js';
import imports from 'src/utils/imports.js';
import BaseTable from 'src/components/shared/table/TableGeneric.vue';
import { ProvinciaService } from 'src/services/manage/provincia.service';
import type { Provincia } from 'src/types/provincia';
import { useNotify } from 'src/utils/notify/notify.js';

/* =================================================== */
/*  ===== DECLARACIONES REF ===== */
/* =================================================== */
const { /*notify_success, notify_warning,*/ notify_error } = useNotify();

// ******* Variables *******
const numberForPage: number[] = imports.getNumberForPage();
const rows = ref<Provincia[]>([]);
const tableGeneric = ref<any>(null);
const isLoading = ref(true);
const separator = ref('vertical');
const title = ref(STRINGS.province.toLowerCase());
const total = ref(0);
const currentPage = ref(1);
const rowsPerPage = ref(numberForPage[0] ?? 10);

// Props
const props = defineProps<{
  TextSearch?: string;
}>();

/* Detalles de las columnas de la tabla, referencias de los nombres de las columnas de la tabla en BD */
const columns: QTableColumn<Provincia>[] = [
  {
    name: `${STRINGS.name}`,
    //required: true,
    label: STRINGS.name,
    align: STRINGS.TableAlign as 'left' | 'right' | 'center',
    field: (row) => row.nombre || '',
    //format: (val) => `${val}`,
    sortable: true,
  },
  {
    name: 'codigo',
    label: STRINGS.code,
    align: STRINGS.TableAlign as 'left' | 'right' | 'center',
    field: (row) => row.codigo || '',
    sortable: true,
  },
];

//******* Funciones *******
/**
 * Función encargada de cargar los datos de la tabla
 */
const InitDataTable = async (): Promise<boolean> => {
  isLoading.value = true;

  try {
    const limit = rowsPerPage.value === 0 ? Math.max(total.value, 1) : rowsPerPage.value;
    const result = await ProvinciaService.list({
      page: currentPage.value,
      limit,
      search: props.TextSearch?.trim() || undefined,
    });

    rows.value = result.items;
    total.value = result.total;
    return true;
  } catch (error) {
    console.error(STRINGS.errorFetch, error);
    notify_error(STRINGS.loadingTablesError);
    rows.value = [];
    total.value = 0;
    return false;
  } finally {
    isLoading.value = false;
  }
};

/**
 * Función encargada de filtrar los datos de la tabla.
 * La búsqueda se realiza en el servidor mediante el parámetro search.
 */
const filteredRows = computed(() => rows.value);

const emit = defineEmits<{
  (e: 'onBlockTabs', value: boolean): void;
  (e: 'onSelected', row: Provincia | null): void;
}>();

/* Función destinada a emit un evento que hablita/desabilita los tabs [Add,Editar,Delete ... ect] */
const BlockTabs = (value: boolean) => {
  if (value) {
    emit('onBlockTabs', true);
  } else {
    emit('onBlockTabs', false);
  }
};

/* Función destinada a recibir de template BaseTable los valores de la fila seleccionada en la tabla */
const DataSelected = (row: Provincia | null) => {
  // Puede ser null si se deseleccionó
  if (row && row.id) {
    // ✅ Emitir el objeto completo hacia el padre
    emit('onSelected', row);
  } else {
    // Opcional: emitir null para que el padre sepa que no hay selección
    emit('onSelected', null);
  }
};

/**
 * Maneja el cambio de página o filas por página solicitado por la tabla
 */
const onRequest = async (request: { page: number; rowsPerPage: number }) => {
  currentPage.value = request.page;
  rowsPerPage.value = request.rowsPerPage;
  await InitDataTable();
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

/**
 * Devuelve todos los registros del filtro actual para la exportación
 */
const getAllRows = async (): Promise<Provincia[]> => {
  try {
    const result = await ProvinciaService.list({
      page: 1,
      limit: Math.max(total.value || rows.value.length, 1),
      search: props.TextSearch?.trim() || undefined,
    });
    return result.items;
  } catch (error) {
    console.error(STRINGS.errorFetch, error);
    return rows.value;
  }
};

//******* Métodos *******
/**
 * Inicializa la carga de datos de la tabla
 * Debe ser llamado explícitamente por el componente padre
 * @returns {Promise<boolean>} true si la carga fue exitosa
 */
const init = async () => {
  return await InitDataTable();
};

// Debounce para la búsqueda en servidor
let searchTimer: ReturnType<typeof setTimeout> | undefined;

watch(
  () => props.TextSearch,
  () => {
    if (searchTimer) clearTimeout(searchTimer);
    searchTimer = setTimeout(async () => {
      currentPage.value = 1;
      tableGeneric.value?.resetPagination?.();
      await InitDataTable();
    }, 300);
  },
);

//******* Métodos *******
/**
 * Método encargado de realizar operaciones, previo de que el componente sea montado en el DOM
 */
onBeforeMount(() => {
  InitDataTable();
});

onBeforeUnmount(() => {
  if (searchTimer) clearTimeout(searchTimer);
});

//Exponer Funciones y Métodos a Template Padre
defineExpose({
  UpdateTable,
  EmptySelected,

  // DATOS PARA EXPORTACIÓN:
  rows, // Datos de la página actual
  filteredRows, // Datos de la página actual
  columns, // Configuración de columnas
  init,
  getAllRows,
});
</script>
