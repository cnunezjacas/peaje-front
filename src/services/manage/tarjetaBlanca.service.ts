import { API_ENDPOINTS } from 'src/config/apiEndpoints';
import { createCrudService } from 'src/services/createCrudService';
import type {
  TarjetaBlanca,
  TarjetaBlancaPayload,
  TarjetaBlancaQuery,
} from 'src/types/tarjetaBlanca';

const crud = createCrudService<TarjetaBlanca, TarjetaBlancaPayload, TarjetaBlancaQuery>(
  API_ENDPOINTS.whiteCard,
);

/**
 * Servicio de tarjetas blancas.
 * `existsByCodigo` valida duplicados por código.
 */
export const TarjetaBlancaService = {
  ...crud,
  existsByCodigo: async (codigo: string): Promise<boolean> => {
    const result = await crud.list({ page: 1, limit: 100000, search: codigo });
    return result.items.some((item) => String(item.codigo).trim() === String(codigo).trim());
  },
};
