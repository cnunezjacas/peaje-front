import { STRINGS } from 'src/utils/string';
import { createCrudService } from 'src/services/createCrudService';
import type { Exento, ExentoPayload } from 'src/types/exento';

export const ExentoService = createCrudService<Exento, ExentoPayload>(STRINGS.urlApiExento);
