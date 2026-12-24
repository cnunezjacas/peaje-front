import { API_ENDPOINTS } from 'src/config/apiEndpoints';
import { createCrudService } from 'src/services/createCrudService';
import type { Moneda, MonedaPayload } from 'src/types/moneda';

export const MonedaService = createCrudService<Moneda, MonedaPayload>(API_ENDPOINTS.currency);
