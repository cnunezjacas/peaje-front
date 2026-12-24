import { STRINGS } from 'src/utils/strings';

const UtilsDelete = (category: string, row: Record<string, any>): string => {
  switch (category) {
    /* ======================== // NOMENCLADORES // ======================== */

    case STRINGS.provinceKey:
      return row.nombre;

    case STRINGS.municipalityKey:
      return row.nombre;

    case STRINGS.organismKey:
      return row.siglas;

    case STRINGS.accountTypeKey:
      return row.codigo;

    case STRINGS.bankKey:
      return row.codigo;

    case STRINGS.currencyKey:
      return row.siglas;

    case STRINGS.vehicleKey:
      return row.nombre;

    case STRINGS.exemptKey:
      return row.nombre;

    case STRINGS.voucherKey:
      return row.nombre;

    case STRINGS.paymentMethodKey:
      return row.descripcion;

    /* ======================== // ENTIDADES // ======================== */

    case STRINGS.accountKey:
      return row.numero;

    case STRINGS.stationKey:
      return row.nombre;

    /* ======================== // STORE // ======================== */
    case STRINGS.whiteCardKey:
      return row.codigo;

    case STRINGS.producedCardKey:
      return row.codigo;

    case STRINGS.supplierKey:
      return row.nombre;

    case STRINGS.whiteCardReceptionKey:
      return row.numero;

    default:
      return '';
  }
};

export { UtilsDelete };
