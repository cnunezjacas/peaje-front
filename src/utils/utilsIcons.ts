import { STRINGS } from 'src/utils/strings';

const UtilsIcons = (category: string): string => {
  switch (category) {
    /* ======================== // NOMENCLADORES // ======================== */

    case STRINGS.provinceKey:
      return 'bi-geo-alt-fill';

    case STRINGS.municipalityKey:
      return 'bi-geo-alt';

    /*case STRINGS.organismKey:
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
      return row.descripcion; */

    /* ======================== // ENTIDADES // ======================== */

    /* case STRINGS.accountKey:
      return row.numero;

    case STRINGS.stationKey:
      return row.nombre;
 */
    /* ======================== // STORE // ======================== */
    case STRINGS.whiteCardKey:
      return 'bi-credit-card-2-front';

    case STRINGS.producedCardKey:
      return 'bi-card-heading';

    case STRINGS.supplierKey:
      return 'add_business';

    /* Others */

    case STRINGS.add:
      return 'note_add';

    default:
      return '';
  }
};

export { UtilsIcons };
