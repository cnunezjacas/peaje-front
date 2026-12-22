import { STRINGS } from 'src/utils/string';
import { createCrudService } from 'src/services/createCrudService';
import type { Vehiculo, VehiculoPayload } from 'src/types/vehiculo';

export const VehiculoService = createCrudService<Vehiculo, VehiculoPayload>(
  STRINGS.urlApiVehiculo,
);
