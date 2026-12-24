import { API_ENDPOINTS } from 'src/config/apiEndpoints';
import { createCrudService } from 'src/services/createCrudService';
import type { Provincia, ProvinciaPayload, ProvinciaQuery } from 'src/types/provincia';

export const ProvinciaService = createCrudService<Provincia, ProvinciaPayload, ProvinciaQuery>(
  API_ENDPOINTS.province,
);
