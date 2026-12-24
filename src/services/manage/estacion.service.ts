import { API_ENDPOINTS } from 'src/config/apiEndpoints';
import { createCrudService } from 'src/services/createCrudService';
import type { Estacion, EstacionPayload, EstacionQuery } from 'src/types/estacion';

export const EstacionService = createCrudService<Estacion, EstacionPayload, EstacionQuery>(
  API_ENDPOINTS.station,
);
