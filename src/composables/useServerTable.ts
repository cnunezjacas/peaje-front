import { ref, computed, onBeforeMount, onBeforeUnmount, watch, type Ref } from 'vue';
import imports from 'src/utils/imports';
import { STRINGS } from 'src/utils/strings';
import { useNotify } from 'src/utils/notify/notify';
import type { PageQuery, PageResult } from 'src/types/table';

/**
 * Lógica común de las tablas paginadas en servidor.
 * Gestiona la carga de la página, la búsqueda con debounce, la selección y la exportación.
 */
export function useServerTable<T extends { id?: string }>(
  list: (query: PageQuery) => Promise<PageResult<T>>,
  searchText: () => string | undefined,
  emit: (event: 'onBlockTabs' | 'onSelected', payload: any) => void,
) {
  const { notify_error } = useNotify();

  const numberForPage: number[] = imports.getNumberForPage();
  const rows = ref([]) as Ref<T[]>;
  const tableGeneric = ref<any>(null);
  const isLoading = ref(true);
  const separator = ref('vertical');
  const total = ref(0);
  const currentPage = ref(1);
  const rowsPerPage = ref(numberForPage[0] ?? 10);

  const InitDataTable = async (): Promise<boolean> => {
    isLoading.value = true;

    try {
      const limit = rowsPerPage.value === 0 ? Math.max(total.value, 1) : rowsPerPage.value;
      const result = await list({
        page: currentPage.value,
        limit,
        search: searchText()?.trim() || undefined,
      });

      rows.value = result.items;
      total.value = result.total;
      return true;
    } catch (error) {
      console.error(STRINGS.errorFetch, error);
      notify_error(STRINGS.tablesLoadError);
      rows.value = [];
      total.value = 0;
      return false;
    } finally {
      isLoading.value = false;
    }
  };

  const filteredRows = computed(() => rows.value);

  const BlockTabs = (value: boolean) => {
    emit('onBlockTabs', !!value);
  };

  const DataSelected = (rows: T[] | null) => {
    emit(
      'onSelected',
      (rows ?? []).filter((row) => row?.id),
    );
  };

  const onRequest = async (request: { page: number; rowsPerPage: number }) => {
    currentPage.value = request.page;
    rowsPerPage.value = request.rowsPerPage;
    await InitDataTable();
  };

  const UpdateTable = async () => {
    if (tableGeneric.value) tableGeneric.value.selectedRows = [];
    BlockTabs(true);
    emit('onSelected', []);
    return await InitDataTable();
  };

  const EmptySelected = () => {
    if (tableGeneric.value) tableGeneric.value.selectedRows = [];
    emit('onSelected', []);
  };

  const getAllRows = async (): Promise<T[]> => {
    try {
      const result = await list({
        page: 1,
        limit: Math.max(total.value || rows.value.length, 1),
        search: searchText()?.trim() || undefined,
      });
      return result.items;
    } catch (error) {
      console.error(STRINGS.errorFetch, error);
      return rows.value;
    }
  };

  const init = async () => InitDataTable();

  let searchTimer: ReturnType<typeof setTimeout> | undefined;

  watch(searchText, () => {
    if (searchTimer) clearTimeout(searchTimer);
    searchTimer = setTimeout(async () => {
      currentPage.value = 1;
      tableGeneric.value?.resetPagination?.();
      await UpdateTable();
    }, 300);
  });

  onBeforeMount(() => {
    InitDataTable();
  });

  onBeforeUnmount(() => {
    if (searchTimer) clearTimeout(searchTimer);
  });

  return {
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
  };
}
