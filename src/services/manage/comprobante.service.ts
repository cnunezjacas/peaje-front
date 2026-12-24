import { API_ENDPOINTS } from 'src/config/apiEndpoints';
import { createCrudService } from 'src/services/createCrudService';
import type { Comprobante, ComprobantePayload } from 'src/types/comprobante';

export const ComprobanteService = createCrudService<Comprobante, ComprobantePayload>(
  API_ENDPOINTS.voucher,
);
