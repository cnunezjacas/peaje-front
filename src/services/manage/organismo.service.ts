import { API_ENDPOINTS } from 'src/config/apiEndpoints';
import { createCrudService } from 'src/services/createCrudService';
import type { Organismo, OrganismoPayload } from 'src/types/organismo';

export const OrganismoService = createCrudService<Organismo, OrganismoPayload>(
  API_ENDPOINTS.organism,
);
