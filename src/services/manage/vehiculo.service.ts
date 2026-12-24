import { API_ENDPOINTS } from 'src/config/apiEndpoints';
import { createCrudService } from 'src/services/createCrudService';
import type { Vehiculo, VehiculoPayload } from 'src/types/vehiculo';

export const VehiculoService = createCrudService<Vehiculo, VehiculoPayload>(
  API_ENDPOINTS.vehicle,
);
