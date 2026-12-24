export interface SelectionTabState {
  editDisabled: boolean;
  deleteDisabled: boolean;
  detailsDisabled: boolean;
}

/**
 * Estado de las pestañas según la cantidad de filas seleccionadas:
 * - 0 filas: Editar, Eliminar y Detalles deshabilitados.
 * - 1 fila: Editar, Eliminar y Detalles habilitados.
 * - 2 o más filas: solo Eliminar queda habilitado; Editar y Detalles se bloquean.
 */
export function getSelectionTabState(count: number): SelectionTabState {
  return {
    editDisabled: count !== 1,
    deleteDisabled: count < 1,
    detailsDisabled: count !== 1,
  };
}

/** Normaliza la selección de la tabla a un arreglo de filas. */
export function normalizeSelectionRows(selection?: unknown): any[] {
  if (Array.isArray(selection)) return selection.filter((row) => row != null);
  if (selection && typeof selection === 'object') return [selection];
  return [];
}
