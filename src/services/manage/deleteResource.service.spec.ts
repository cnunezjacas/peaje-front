import { beforeEach, describe, expect, it, vi } from 'vitest';

const apiMock = vi.hoisted(() => ({
  get: vi.fn(),
  post: vi.fn(),
  patch: vi.fn(),
  delete: vi.fn(),
}));

vi.mock('src/boot/axios', () => ({ api: apiMock }));

import { STRINGS } from 'src/utils/strings';
import { deleteManyResources } from './deleteResource.service';

describe('deleteManyResources', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('elimina todos los ids y cuenta los éxitos', async () => {
    apiMock.delete.mockResolvedValue({ data: undefined });

    const result = await deleteManyResources(STRINGS.provinceKey, ['1', '2']);

    expect(result).toEqual({ deleted: 2, failed: 0, unsupported: false });
    expect(apiMock.delete).toHaveBeenCalledTimes(2);
  });

  it('continúa si falla un elemento y cuenta el fallo', async () => {
    apiMock.delete
      .mockResolvedValueOnce({ data: undefined })
      .mockRejectedValueOnce(new Error('fallo'))
      .mockResolvedValueOnce({ data: undefined });

    const result = await deleteManyResources(STRINGS.provinceKey, ['1', '2', '3']);

    expect(result).toEqual({ deleted: 2, failed: 1, unsupported: false });
    expect(apiMock.delete).toHaveBeenCalledTimes(3);
  });

  it('devuelve unsupported si la categoría no tiene servicio', async () => {
    const result = await deleteManyResources('categoria_desconocida', ['1', '2']);

    expect(result).toEqual({ deleted: 0, failed: 2, unsupported: true });
    expect(apiMock.delete).not.toHaveBeenCalled();
  });
});
