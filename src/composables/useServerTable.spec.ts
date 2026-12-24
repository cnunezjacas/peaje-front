import { defineComponent, ref } from 'vue';
import { flushPromises, mount } from '@vue/test-utils';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useServerTable } from './useServerTable';

const notifyError = vi.hoisted(() => vi.fn());

vi.mock('src/utils/notify/notify', () => ({
  useNotify: () => ({
    notify_error: notifyError,
    notify_success: vi.fn(),
    notify_warning: vi.fn(),
  }),
}));

interface Row {
  id: string;
}

function createList() {
  return vi.fn().mockResolvedValue({
    items: [{ id: '1' }],
    total: 1,
    page: 1,
    limit: 10,
  });
}

function mountTable(list: ReturnType<typeof createList>, searchText = '') {
  const search = ref(searchText);
  const emitted: Array<[string, unknown]> = [];
  let table!: ReturnType<typeof useServerTable<Row>>;

  const Host = defineComponent({
    setup() {
      table = useServerTable<Row>(
        list,
        () => search.value,
        (event, payload) => emitted.push([event, payload]),
      );
      return () => null;
    },
  });

  const wrapper = mount(Host);
  return { wrapper, table, search, emitted };
}

describe('useServerTable', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.useRealTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('carga la primera página al montar', async () => {
    const list = createList();
    const { table } = mountTable(list);
    await flushPromises();

    expect(list).toHaveBeenCalledWith({ page: 1, limit: 10, search: undefined });
    expect(table.rows.value).toEqual([{ id: '1' }]);
    expect(table.total.value).toBe(1);
    expect(table.isLoading.value).toBe(false);
  });

  it('notifica error y deja la tabla vacía si falla la carga', async () => {
    const list = vi.fn().mockRejectedValue(new Error('fallo'));
    const { table } = mountTable(list);
    await flushPromises();

    expect(notifyError).toHaveBeenCalledOnce();
    expect(table.rows.value).toEqual([]);
    expect(table.total.value).toBe(0);
    expect(table.isLoading.value).toBe(false);
  });

  it('busca con debounce de 300 ms y vuelve a la página 1', async () => {
    const list = createList();
    const { search } = mountTable(list);
    await flushPromises();
    list.mockClear();
    vi.useFakeTimers();

    search.value = 'abc';
    await vi.advanceTimersByTimeAsync(299);
    expect(list).not.toHaveBeenCalled();

    await vi.advanceTimersByTimeAsync(1);
    await flushPromises();

    expect(list).toHaveBeenCalledWith({ page: 1, limit: 10, search: 'abc' });
  });

  it('cambia de página y expone onRequest', async () => {
    const list = createList();
    const { table } = mountTable(list);
    await flushPromises();
    list.mockClear();

    await table.onRequest({ page: 3, rowsPerPage: 20 });

    expect(list).toHaveBeenCalledWith({ page: 3, limit: 20, search: undefined });
  });

  it('emite onSelected con las filas seleccionadas o lista vacía', () => {
    const list = createList();
    const { table, emitted } = mountTable(list);

    table.DataSelected([{ id: '9' }, { id: '10' }]);
    table.DataSelected(null);
    table.DataSelected([{ id: '' }]);

    expect(emitted).toEqual([
      ['onSelected', [{ id: '9' }, { id: '10' }]],
      ['onSelected', []],
      ['onSelected', []],
    ]);
  });

  it('UpdateTable limpia la selección y avisa al padre', async () => {
    const list = createList();
    const { table, emitted } = mountTable(list);
    await flushPromises();
    emitted.length = 0;

    table.tableGeneric.value = { selectedRows: [{ id: '1' }] };
    await table.UpdateTable();

    expect(table.tableGeneric.value.selectedRows).toEqual([]);
    expect(emitted).toContainEqual(['onSelected', []]);
  });

  it('getAllRows pide todas las filas con el total actual', async () => {
    const list = createList();
    list.mockResolvedValueOnce({ items: [{ id: '1' }], total: 42, page: 1, limit: 10 });
    const { table } = mountTable(list, 'filtro');
    await flushPromises();
    list.mockClear();

    await table.getAllRows();

    expect(list).toHaveBeenCalledWith({ page: 1, limit: 42, search: 'filtro' });
  });
});
