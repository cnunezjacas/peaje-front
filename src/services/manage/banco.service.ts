import { API_ENDPOINTS } from 'src/config/apiEndpoints';
import { createCrudService } from 'src/services/createCrudService';
import type { Banco, BancoPayload } from 'src/types/banco';

export const BancoService = createCrudService<Banco, BancoPayload>(API_ENDPOINTS.bank);
