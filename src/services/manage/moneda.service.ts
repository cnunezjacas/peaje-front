import { STRINGS } from 'src/utils/string';
import { createCrudService } from 'src/services/createCrudService';
import type { Moneda, MonedaPayload } from 'src/types/moneda';

export const MonedaService = createCrudService<Moneda, MonedaPayload>(STRINGS.urlApiMoneda);
