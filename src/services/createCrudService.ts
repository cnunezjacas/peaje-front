import { api } from 'src/boot/axios';
import type { PageQuery, PageResult } from 'src/types/table';

type ApiRecord = Record<string, any>;

export interface CrudService<T, P, Q extends PageQuery = PageQuery> {
  list(query?: Q): Promise<PageResult<T>>;
  create(payload: P): Promise<T>;
  update(id: string, payload: P): Promise<T>;
  remove(id: string): Promise<void>;
  exists(field: string, value: unknown): Promise<boolean>;
}

function asRecord(value: unknown): ApiRecord | null {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
    ? (value as ApiRecord)
    : null;
}

function pickItems<T>(payload: unknown): T[] {
  if (Array.isArray(payload)) return payload as T[];

  const record = asRecord(payload);
  if (!record) return [];

  if (Array.isArray(record.data)) return record.data as T[];
  if (Array.isArray(record.items)) return record.items as T[];

  const dataRecord = asRecord(record.data);
  if (dataRecord) {
    if (Array.isArray(dataRecord.items)) return dataRecord.items as T[];
    if (Array.isArray(dataRecord.data)) return dataRecord.data as T[];
  }

  return [];
}

function toNumber(value: unknown, fallback: number): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function normalizePage<T>(payload: unknown, query: PageQuery): PageResult<T> {
  const record = asRecord(payload) ?? {};
  const dataRecord = asRecord(record.data);
  const meta =
    asRecord(record.meta) ??
    asRecord(record.pagination) ??
    asRecord(dataRecord?.meta) ??
    asRecord(dataRecord?.pagination) ??
    dataRecord ??
    {};
  const items = pickItems<T>(payload);

  return {
    items,
    total: toNumber(
      record.total ?? dataRecord?.total ?? meta.total ?? record.totalItems ?? meta.totalItems,
      items.length,
    ),
    page: toNumber(record.page ?? dataRecord?.page ?? meta.page, query.page ?? 1),
    limit: toNumber(record.limit ?? dataRecord?.limit ?? meta.limit, query.limit ?? 10),
  };
}

/**
 * Fábrica de servicios CRUD tipados.
 * `list` envía `search`, `page` y `limit`, y normaliza la respuesta paginada.
 */
export function createCrudService<T, P, Q extends PageQuery = PageQuery>(
  baseUrl: string,
): CrudService<T, P, Q> {
  const list = async (query: Q = {} as Q): Promise<PageResult<T>> => {
    const params: ApiRecord = {
      ...query,
      page: query.page ?? 1,
      limit: query.limit ?? 10,
    };
    if (!query.search) delete params.search;

    const response = await api.get<unknown>(baseUrl, { params });
    return normalizePage<T>(response.data, query);
  };

  return {
    list,
    create: async (payload: P): Promise<T> => {
      const response = await api.post<T>(baseUrl, payload);
      return response.data;
    },
    update: async (id: string, payload: P): Promise<T> => {
      const response = await api.patch<T>(`${baseUrl}/${id}`, payload);
      return response.data;
    },
    remove: async (id: string): Promise<void> => {
      await api.delete<void>(`${baseUrl}/${id}`);
    },
    exists: async (field: string, value: unknown): Promise<boolean> => {
      const result = await list({ page: 1, limit: 100000 } as Q);
      return result.items.some((item) => String((item as ApiRecord)[field]) === String(value));
    },
  };
}
