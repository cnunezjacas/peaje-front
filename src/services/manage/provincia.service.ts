import { api } from 'src/boot/axios';
import { STRINGS } from 'src/utils/string';
import type {
  Provincia,
  ProvinciaPage,
  ProvinciaPayload,
  ProvinciaQuery,
} from 'src/types/provincia';

type ApiRecord = Record<string, any>;

const BASE_URL = STRINGS.urlApiProvincia;

function asRecord(value: unknown): ApiRecord | null {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
    ? (value as ApiRecord)
    : null;
}

function pickItems(payload: unknown): Provincia[] {
  if (Array.isArray(payload)) return payload as Provincia[];

  const record = asRecord(payload);
  if (!record) return [];

  if (Array.isArray(record.data)) return record.data as Provincia[];
  if (Array.isArray(record.items)) return record.items as Provincia[];

  const dataRecord = asRecord(record.data);
  if (dataRecord) {
    if (Array.isArray(dataRecord.items)) return dataRecord.items as Provincia[];
    if (Array.isArray(dataRecord.data)) return dataRecord.data as Provincia[];
  }

  return [];
}

function toNumber(value: unknown, fallback: number): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function normalizePage(payload: unknown, query: ProvinciaQuery): ProvinciaPage {
  const record = asRecord(payload) ?? {};
  const meta = asRecord(record.meta) ?? asRecord(record.pagination) ?? asRecord(record.data) ?? {};
  const items = pickItems(payload);

  return {
    items,
    total: toNumber(record.total ?? meta.total ?? record.totalItems ?? meta.totalItems, items.length),
    page: toNumber(record.page ?? meta.page, query.page ?? 1),
    limit: toNumber(record.limit ?? meta.limit, query.limit ?? 10),
  };
}

export const ProvinciaService = {
  list: async (query: ProvinciaQuery = {}): Promise<ProvinciaPage> => {
    const params = {
      ...(query.search ? { search: query.search } : {}),
      page: query.page ?? 1,
      limit: query.limit ?? 10,
    };
    const response = await api.get<unknown>(BASE_URL, { params });
    return normalizePage(response.data, query);
  },
  create: async (payload: ProvinciaPayload): Promise<Provincia> => {
    const response = await api.post<Provincia>(BASE_URL, payload);
    return response.data;
  },
  update: async (id: string, payload: ProvinciaPayload): Promise<Provincia> => {
    const response = await api.patch<Provincia>(`${BASE_URL}/${id}`, payload);
    return response.data;
  },
  remove: async (id: string): Promise<void> => {
    await api.delete<void>(`${BASE_URL}/${id}`);
  },
};
