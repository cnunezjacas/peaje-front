/**
 * @module searchIdAccount
 * @description Valida la existencia y el tipo de una cuenta bancaria usando los
 * servicios tipados de cuentas y tipos de cuenta.
 */

import { CuentaService } from 'src/services/manage/cuenta.service';
import { TipoCuentaService } from 'src/services/manage/tipoCuenta.service';

export interface AccountValidationResult {
  id: string | null;
  isValidType: boolean;
  message: string;
  isValid?: boolean;
}

/**
 * Verifica si un número de cuenta existe y si está asociado a un tipo específico.
 *
 * @param accountNumber - Número de cuenta a validar
 * @param accountTypeCode - Código del tipo de cuenta esperado (por ejemplo 'CUP' o 'CUC')
 * @returns ID de la cuenta, si es válida y el mensaje descriptivo
 */
export const searchIdAccount = async (
  accountNumber: string,
  accountTypeCode: string,
): Promise<AccountValidationResult> => {
  if (!accountNumber || !accountTypeCode) {
    return {
      id: null,
      isValidType: false,
      message: 'Parámetros incompletos para validar la cuenta.',
    };
  }

  try {
    const cuentasResult = await CuentaService.list({
      page: 1,
      limit: 100000,
      search: accountNumber,
    });
    const cuentas = cuentasResult.items;

    if (!cuentas.length) {
      return {
        id: null,
        isValidType: false,
        message: 'La cuenta no está registrada en el sistema.',
      };
    }

    const cuentaEncontrada = cuentas.find(
      (c) => String(c.numero).trim() === String(accountNumber).trim(),
    );

    if (!cuentaEncontrada) {
      return {
        id: null,
        isValidType: false,
        message: 'La cuenta no está registrada en el sistema.',
      };
    }

    const cuentaId = cuentaEncontrada.id ?? cuentaEncontrada._id ?? null;
    const tipoCuenta = cuentaEncontrada.tipo;
    const tipoCuentaId =
      typeof tipoCuenta === 'object' && tipoCuenta !== null
        ? (tipoCuenta.id ?? tipoCuenta._id)
        : undefined;

    let tipoCodigo =
      typeof tipoCuenta === 'object' && tipoCuenta !== null ? tipoCuenta.codigo : undefined;

    if (!tipoCodigo && tipoCuentaId) {
      const tiposResult = await TipoCuentaService.list({ page: 1, limit: 100000 });
      const tipo = tiposResult.items.find(
        (item) => String(item.id ?? item._id) === String(tipoCuentaId),
      );
      tipoCodigo = tipo?.codigo;
    }

    if (!tipoCodigo) {
      return {
        id: cuentaId,
        isValidType: false,
        message: 'No se pudo validar el tipo de cuenta.',
      };
    }

    const isValidType = String(tipoCodigo).trim() === String(accountTypeCode).trim();

    return {
      id: cuentaId,
      isValidType,
      message: isValidType ? '' : `El número de cuenta no está registrado como ${accountTypeCode}.`,
    };
  } catch (error) {
    console.error('❌ Error en searchIdAccount:', { accountNumber, accountTypeCode, error });
    return {
      id: null,
      isValidType: false,
      message: 'Error al validar la cuenta. Intente nuevamente.',
    };
  }
};

export default searchIdAccount;
