import { API_ENDPOINTS } from 'src/config/apiEndpoints';
import { createCrudService } from 'src/services/createCrudService';
import type {
  RecepcionTarjetaBlanca,
  RecepcionTarjetaBlancaPayload,
  RecepcionTarjetaBlancaQuery,
} from 'src/types/recepcionTarjetaBlanca';

const crud = createCrudService<
  RecepcionTarjetaBlanca,
  RecepcionTarjetaBlancaPayload,
  RecepcionTarjetaBlancaQuery
>(API_ENDPOINTS.whiteCardReception);

/**
 * Servicio de recepciones de tarjeta blanca.
 * `existsByNumero` valida duplicados por número de recepción.
 */
export const RecepcionTarjetaBlancaService = {
  ...crud,
  existsByNumero: async (numero: string): Promise<boolean> => {
    const result = await crud.list({ page: 1, limit: 100000, search: numero });
    return result.items.some((item) => String(item.numero).trim() === String(numero).trim());
  },
};
