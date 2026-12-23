import { STRINGS } from 'src/utils/string';
import { createCrudService } from 'src/services/createCrudService';
import type { Estacion, EstacionPayload, EstacionQuery } from 'src/types/estacion';

export const EstacionService = createCrudService<Estacion, EstacionPayload, EstacionQuery>(
  STRINGS.urlApiEstacion,
);
