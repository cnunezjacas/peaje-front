import { API_ENDPOINTS } from 'src/config/apiEndpoints';
import { createCrudService } from 'src/services/createCrudService';
import type { Proveedor, ProveedorPayload, ProveedorQuery } from 'src/types/proveedor';

const crud = createCrudService<Proveedor, ProveedorPayload, ProveedorQuery>(
  API_ENDPOINTS.supplier,
);

/**
 * Servicio de proveedores.
 * `existsByCodigo` valida duplicados por código.
 */
export const ProveedorService = {
  ...crud,
  existsByCodigo: async (codigo: string): Promise<boolean> => {
    const result = await crud.list({ page: 1, limit: 100000, search: codigo });
    return result.items.some((item) => String(item.codigo).trim() === String(codigo).trim());
  },
};
