import { describe, expect, it } from 'vitest';
import { getSelectionTabState, normalizeSelectionRows } from './selection';

describe('getSelectionTabState', () => {
  it('deshabilita editar, eliminar y detalles sin selección', () => {
    expect(getSelectionTabState(0)).toEqual({
      editDisabled: true,
      deleteDisabled: true,
      detailsDisabled: true,
    });
  });

  it('habilita editar, eliminar y detalles con una sola fila', () => {
    expect(getSelectionTabState(1)).toEqual({
      editDisabled: false,
      deleteDisabled: false,
      detailsDisabled: false,
    });
  });

  it('con varias filas solo deja habilitado eliminar', () => {
    expect(getSelectionTabState(2)).toEqual({
      editDisabled: true,
      deleteDisabled: false,
      detailsDisabled: true,
    });
    expect(getSelectionTabState(5)).toEqual({
      editDisabled: true,
      deleteDisabled: false,
      detailsDisabled: true,
    });
  });
});

describe('normalizeSelectionRows', () => {
  it('acepta arreglos y descarta nulos', () => {
    expect(normalizeSelectionRows([{ id: '1' }, null, { id: '2' }])).toEqual([
      { id: '1' },
      { id: '2' },
    ]);
  });

  it('envuelve una fila suelta y devuelve vacío para null o undefined', () => {
    expect(normalizeSelectionRows({ id: '1' })).toEqual([{ id: '1' }]);
    expect(normalizeSelectionRows(null)).toEqual([]);
    expect(normalizeSelectionRows(undefined)).toEqual([]);
  });
});
