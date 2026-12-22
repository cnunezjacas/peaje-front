import { STRINGS } from 'src/utils/string';
import { createCrudService } from 'src/services/createCrudService';
import type { Organismo, OrganismoPayload } from 'src/types/organismo';

export const OrganismoService = createCrudService<Organismo, OrganismoPayload>(
  STRINGS.urlApiOrganismo,
);
