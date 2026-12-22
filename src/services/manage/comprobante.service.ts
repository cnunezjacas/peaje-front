import { STRINGS } from 'src/utils/string';
import { createCrudService } from 'src/services/createCrudService';
import type { Comprobante, ComprobantePayload } from 'src/types/comprobante';

export const ComprobanteService = createCrudService<Comprobante, ComprobantePayload>(
  STRINGS.urlApiComprobante,
);
