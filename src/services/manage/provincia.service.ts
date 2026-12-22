import { STRINGS } from 'src/utils/string';
import { createCrudService } from 'src/services/createCrudService';
import type { Provincia, ProvinciaPayload, ProvinciaQuery } from 'src/types/provincia';

export const ProvinciaService = createCrudService<Provincia, ProvinciaPayload, ProvinciaQuery>(
  STRINGS.urlApiProvincia,
);
