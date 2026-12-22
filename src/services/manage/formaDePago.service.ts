import { STRINGS } from 'src/utils/string';
import { createCrudService } from 'src/services/createCrudService';
import type { FormaDePago, FormaDePagoPayload } from 'src/types/formaDePago';

export const FormaDePagoService = createCrudService<FormaDePago, FormaDePagoPayload>(
  STRINGS.urlApiFormaDePago,
);
