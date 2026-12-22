import { STRINGS } from 'src/utils/string';
import { createCrudService } from 'src/services/createCrudService';
import type { Banco, BancoPayload } from 'src/types/banco';

export const BancoService = createCrudService<Banco, BancoPayload>(STRINGS.urlApiBanco);
