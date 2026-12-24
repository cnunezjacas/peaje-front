import { API_ENDPOINTS } from 'src/config/apiEndpoints';
import { createCrudService } from 'src/services/createCrudService';
import type { Exento, ExentoPayload } from 'src/types/exento';

export const ExentoService = createCrudService<Exento, ExentoPayload>(API_ENDPOINTS.exempt);
