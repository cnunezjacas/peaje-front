import { API_ENDPOINTS } from 'src/config/apiEndpoints';
import { createCrudService } from 'src/services/createCrudService';
import type { FormaDePago, FormaDePagoPayload } from 'src/types/formaDePago';

export const FormaDePagoService = createCrudService<FormaDePago, FormaDePagoPayload>(
  API_ENDPOINTS.paymentMethod,
);
