import { STRINGS } from 'src/utils/string';
import { createCrudService } from 'src/services/createCrudService';
import type {
  TarjetaProducida,
  TarjetaProducidaPayload,
  TarjetaProducidaQuery,
} from 'src/types/tarjetaProducida';

const crud = createCrudService<TarjetaProducida, TarjetaProducidaPayload, TarjetaProducidaQuery>(
  STRINGS.urlApiTarjetaProducida,
);

/**
 * Servicio de tarjetas producidas.
 * `existsByCodigo` valida duplicados por código.
 */
export const TarjetaProducidaService = {
  ...crud,
  existsByCodigo: async (codigo: string): Promise<boolean> => {
    const result = await crud.list({ page: 1, limit: 100000, search: codigo });
    return result.items.some((item) => String(item.codigo).trim() === String(codigo).trim());
  },
};
