import { beforeEach, describe, expect, it, vi } from 'vitest';

const apiMock = vi.hoisted(() => ({
  get: vi.fn(),
  post: vi.fn(),
  patch: vi.fn(),
  delete: vi.fn(),
}));

vi.mock('src/boot/axios', () => ({ api: apiMock }));

import { createCrudService } from './createCrudService';

interface Item {
  id: string;
  codigo: string;
}

const service = createCrudService<Item, Partial<Item>>('/items');

describe('createCrudService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('normaliza una respuesta paginada plana y envía page/limit por defecto', async () => {
    apiMock.get.mockResolvedValue({
      data: { data: [{ id: '1', codigo: 'A' }], total: 1 },
    });

    const result = await service.list();

    expect(apiMock.get).toHaveBeenCalledWith('/items', {
      params: { page: 1, limit: 10 },
    });
    expect(result).toEqual({
      items: [{ id: '1', codigo: 'A' }],
      total: 1,
      page: 1,
      limit: 10,
    });
  });

  it('normaliza una respuesta con data.items y meta.total', async () => {
    apiMock.get.mockResolvedValue({
      data: {
        data: { items: [{ id: '2', codigo: 'B' }], meta: { total: 7, page: 2, limit: 5 } },
      },
    });

    const result = await service.list({ search: 'B', page: 2, limit: 5 });

    expect(apiMock.get).toHaveBeenCalledWith('/items', {
      params: { search: 'B', page: 2, limit: 5 },
    });
    expect(result).toEqual({
      items: [{ id: '2', codigo: 'B' }],
      total: 7,
      page: 2,
      limit: 5,
    });
  });

  it('omite search cuando está vacío', async () => {
    apiMock.get.mockResolvedValue({ data: { data: [], total: 0 } });

    await service.list({ search: '', page: 1, limit: 10 });

    expect(apiMock.get).toHaveBeenCalledWith('/items', {
      params: { page: 1, limit: 10 },
    });
  });

  it('crea, actualiza y elimina con los verbos correctos', async () => {
    apiMock.post.mockResolvedValue({ data: { id: '3', codigo: 'C' } });
    apiMock.patch.mockResolvedValue({ data: { id: '3', codigo: 'D' } });
    apiMock.delete.mockResolvedValue({ data: undefined });

    await expect(service.create({ codigo: 'C' })).resolves.toEqual({ id: '3', codigo: 'C' });
    await expect(service.update('3', { codigo: 'D' })).resolves.toEqual({ id: '3', codigo: 'D' });
    await service.remove('3');

    expect(apiMock.post).toHaveBeenCalledWith('/items', { codigo: 'C' });
    expect(apiMock.patch).toHaveBeenCalledWith('/items/3', { codigo: 'D' });
    expect(apiMock.delete).toHaveBeenCalledWith('/items/3');
  });

  it('exists compara el campo como texto', async () => {
    apiMock.get.mockResolvedValue({
      data: { data: [{ id: '1', codigo: '100' }], total: 1 },
    });

    await expect(service.exists('codigo', 100)).resolves.toBe(true);
    await expect(service.exists('codigo', '200')).resolves.toBe(false);
    expect(apiMock.get).toHaveBeenCalledWith('/items', {
      params: { page: 1, limit: 100000 },
    });
  });
});
