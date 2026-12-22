import { STRINGS } from 'src/utils/string';
import { createCrudService } from 'src/services/createCrudService';
import type { TipoCuenta, TipoCuentaPayload } from 'src/types/tipoCuenta';

export const TipoCuentaService = createCrudService<TipoCuenta, TipoCuentaPayload>(
  STRINGS.urlApiTipoCuenta,
);
