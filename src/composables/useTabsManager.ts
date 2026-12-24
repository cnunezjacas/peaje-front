import { computed, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { STRINGS } from 'src/utils/strings';
import { UI } from 'src/config/ui';
import { useNotify } from 'src/utils/notify/notify';
import { getDetailsConfig } from 'src/config/detailsConfig';
import { getPath } from 'src/utils/utilsRoutes/utilsRoutes';
import { useTableExport } from 'src/composables/useTableExport';
import type { TabsGroupConfig, TabsItemConfig } from 'src/types/tabs';
import { getSelectionTabState, normalizeSelectionRows } from 'src/utils/selection';

type ComponentKind = 'add' | 'update' | 'table';

/**
 * Lógica común de las pestañas de gestión (nomencladores, entidades y almacén).
 * Las acciones se resuelven con la configuración del módulo activo según la ruta.
 */
export function useTabsManager(config: TabsGroupConfig) {
  const route = useRoute();
  const { notify_success, notify_warning, notify_error } = useNotify();
  const { exportToExcel } = useTableExport();

  const tab = ref('');
  const TextSearch = ref('');
  const objectSelected = ref<{ row?: any; rows?: any[] }>({});
  const detailsDialog = ref<any>(null);
  const detailsDialogOpen = ref(false);
  const detailsConfig = ref<any>({});
  const deleteDialog = ref<any>(null);

  const enabledTabClass = 'text-xs text-bold';
  const disabledTabClass = `${enabledTabClass} ${UI.disabledClass}`;

  const disabledEdit = ref(disabledTabClass);
  const disabledDelete = ref(disabledTabClass);
  const disabledDetails = ref(disabledTabClass);
  const disabledUpdate = ref(enabledTabClass);

  const componentRefs: Record<string, any> = {};

  const setComponentRef = (routeKey: string, kind: ComponentKind, el: any) => {
    const id = `${routeKey}:${kind}`;
    if (el) componentRefs[id] = el;
    else delete componentRefs[id];
  };

  const refSetters: Record<string, (el: any) => void> = {};
  const getRefSetter = (routeKey: string, kind: ComponentKind) => {
    const id = `${routeKey}:${kind}`;
    if (!refSetters[id]) {
      refSetters[id] = (el: any) => setComponentRef(routeKey, kind, el);
    }
    return refSetters[id];
  };

  const getComponentRef = (routeKey: string, kind: ComponentKind) =>
    componentRefs[`${routeKey}:${kind}`];

  const activeItem = computed<TabsItemConfig | null>(() => {
    const path = getPath(route);
    return config.items.find((item) => path.includes(item.routeKey)) ?? null;
  });

  const isActive = (item: TabsItemConfig) => activeItem.value?.routeKey === item.routeKey;

  /**
   * Ajusta las pestañas según la cantidad de filas seleccionadas:
   * - 0 filas: Editar, Eliminar y Detalles deshabilitados.
   * - 1 fila: Editar, Eliminar y Detalles habilitados.
   * - 2 o más filas: solo Eliminar queda habilitado; Editar y Detalles se bloquean.
   * Agregar, Exportar (todos los registros) y Actualizar no dependen de la selección.
   */
  const applySelection = (rows: any[]) => {
    const state = getSelectionTabState(rows.length);
    disabledEdit.value = state.editDisabled ? disabledTabClass : enabledTabClass;
    disabledDelete.value = state.deleteDisabled ? disabledTabClass : enabledTabClass;
    disabledDetails.value = state.detailsDisabled ? disabledTabClass : enabledTabClass;
  };

  /** `true` significa que la tabla quedó sin selección (cambio de página, refresco, etc.). */
  const BlockTabs = (cleared: boolean) => {
    if (!cleared) return;
    objectSelected.value = {};
    applySelection([]);
  };

  const RowSelection = (selection?: unknown) => {
    const rows = normalizeSelectionRows(selection);

    objectSelected.value = rows.length
      ? { rows, row: rows.length === 1 ? rows[0] : undefined }
      : {};
    applySelection(rows);
  };

  const tableUpdater = (isConfirm = false) => {
    if (!isConfirm) return false;

    const item = activeItem.value;
    if (!item?.tableComponent) return false;

    const tableRef = getComponentRef(item.routeKey, 'table');
    const method = item.refreshMethod ?? config.defaultRefreshMethod ?? 'init';
    if (!tableRef || typeof tableRef[method] !== 'function') return false;

    return tableRef[method]();
  };

  const handleExport = async () => {
    const item = activeItem.value;
    if (!item) {
      notify_error('Módulo no reconocido para exportar');
      return;
    }

    if (!item.tableComponent) {
      notify_error('Tabla no disponible');
      return;
    }

    const tableRef = getComponentRef(item.routeKey, 'table');
    if (!tableRef) {
      notify_error('Tabla no disponible');
      return;
    }

    const data =
      typeof tableRef.getAllRows === 'function'
        ? await tableRef.getAllRows()
        : tableRef.filteredRows ||
          tableRef.rows ||
          (typeof tableRef.getRows === 'function' ? tableRef.getRows() : []) ||
          [];

    const columns =
      tableRef.columns ||
      (typeof tableRef.getColumns === 'function' ? tableRef.getColumns() : []) ||
      [];

    if (data.length === 0) {
      notify_error('No hay datos para exportar');
      return;
    }

    const moduleName =
      (STRINGS as unknown as Record<string, string>)[item.routeKey] || item.routeKey;
    const filename = `${moduleName}_${new Date().toISOString().slice(0, 10)}_${Date.now()}`;
    const result = await exportToExcel(data, columns, filename);

    if (result.success) {
      notify_success('Fichero listo para descargar');
    } else {
      notify_error(result.error || 'Error al generar el archivo');
    }
  };

  const onItemClick = async (value: string) => {
    switch (value) {
      case STRINGS.add: {
        const item = activeItem.value;
        if (!item) return;
        getComponentRef(item.routeKey, 'add')?.getUpDialogAdd?.();
        break;
      }
      case STRINGS.edit: {
        if (disabledEdit.value.includes(UI.disabledClass)) return;
        const item = activeItem.value;
        if (!item?.updateComponent) return;
        getComponentRef(item.routeKey, 'update')?.getUpDialogEdit?.(objectSelected.value?.row);
        break;
      }
      case STRINGS.delete:
        if (!disabledDelete.value.includes(UI.disabledClass)) {
          deleteDialog.value?.getUpDialogDelete?.(
            objectSelected.value?.rows ?? [],
            getPath(route),
          );
        }
        break;
      case STRINGS.export:
        if (config.exportAction === 'excel') {
          await handleExport();
        } else if (config.exportAction === 'warning') {
          notify_warning('TODO: Implementar');
        } else {
          notify_error('TODO: Exportar');
        }
        break;
      case STRINGS.details:
        if (disabledDetails.value.includes(UI.disabledClass)) return;
        if (config.detailsAction === 'error') {
          notify_error('TODO: Detalles');
          break;
        }
        detailsConfig.value = getDetailsConfig(route.fullPath);
        if (!detailsConfig.value || !objectSelected.value?.row) {
          notify_error(STRINGS.noRowSelected);
          return;
        }
        detailsDialog.value?.show?.(objectSelected.value.row, detailsConfig.value);
        break;
      case STRINGS.update:
        if (tableUpdater(true)) notify_success(STRINGS.tableUpdated);
        else notify_error(STRINGS.tableUpdateError);
        break;
      default:
        break;
    }
  };

  const resetSearch = () => {
    TextSearch.value = '';
  };

  const onDetailsClose = () => {
    detailsDialogOpen.value = false;
  };

  const EmptySelected = () => {
    BlockTabs(true);
    if (!config.clearTableSelections) return;

    config.items.forEach((item) => {
      if (!item.tableComponent) return;
      getComponentRef(item.routeKey, 'table')?.EmptySelected?.();
    });
  };

  watch(
    () => route.fullPath,
    () => {
      RowSelection();
    },
    { immediate: true },
  );

  return {
    tab,
    TextSearch,
    disabledEdit,
    disabledDelete,
    disabledDetails,
    disabledUpdate,
    isActive,
    getRefSetter,
    deleteDialog,
    detailsDialog,
    detailsDialogOpen,
    onDetailsClose,
    BlockTabs,
    RowSelection,
    tableUpdater,
    onItemClick,
    resetSearch,
    EmptySelected,
  };
}
