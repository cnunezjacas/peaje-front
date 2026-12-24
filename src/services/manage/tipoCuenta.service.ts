import { API_ENDPOINTS } from 'src/config/apiEndpoints';
import { createCrudService } from 'src/services/createCrudService';
import type { TipoCuenta, TipoCuentaPayload } from 'src/types/tipoCuenta';

export const TipoCuentaService = createCrudService<TipoCuenta, TipoCuentaPayload>(
  API_ENDPOINTS.accountType,
);
