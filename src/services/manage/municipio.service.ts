import { API_ENDPOINTS } from 'src/config/apiEndpoints';
import { createCrudService } from 'src/services/createCrudService';
import type { Municipio, MunicipioPayload, MunicipioQuery } from 'src/types/municipio';

export const MunicipioService = createCrudService<Municipio, MunicipioPayload, MunicipioQuery>(
  API_ENDPOINTS.municipality,
);
