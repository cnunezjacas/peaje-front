import { API_ENDPOINTS } from 'src/config/apiEndpoints';
import { createCrudService } from 'src/services/createCrudService';
import type { Cuenta, CuentaPayload, CuentaQuery } from 'src/types/cuenta';

const crud = createCrudService<Cuenta, CuentaPayload, CuentaQuery>(API_ENDPOINTS.account);

/**
 * Servicio de cuentas bancarias.
 * `existsByNumeroBanco` valida duplicados por número de cuenta y banco.
 */
export const CuentaService = {
  ...crud,
  existsByNumeroBanco: async (numero: string, bancoId: string): Promise<boolean> => {
    const result = await crud.list({ page: 1, limit: 100000, search: numero });
    return result.items.some((item) => {
      const bancoItem = String(item.banco?.id ?? item.banco?._id ?? item.banco_id ?? '');
      return (
        String(item.numero).trim() === String(numero).trim() &&
        bancoItem === String(bancoId)
      );
    });
  },
};
