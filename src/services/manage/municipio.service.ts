import { STRINGS } from 'src/utils/string';
import { createCrudService } from 'src/services/createCrudService';
import type { Municipio, MunicipioPayload, MunicipioQuery } from 'src/types/municipio';

export const MunicipioService = createCrudService<Municipio, MunicipioPayload, MunicipioQuery>(
  STRINGS.urlApiMunicipio,
);
