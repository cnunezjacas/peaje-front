import { STRINGS } from './string';

const UtilsIcons = (category: string): string => {
  switch (category) {
    /* ======================== // NOMENCLADORES // ======================== */

    case STRINGS.provinciaLowercase:
      return 'bi-geo-alt-fill';

    case STRINGS.municipioLowercase:
      return 'bi-geo-alt';

    /*case STRINGS.organismoLowercase:
      return row.siglas;

    case STRINGS.tipoCuentaLowercaseURL:
      return row.codigo;

    case STRINGS.bancoLowercase:
      return row.codigo;

    case STRINGS.monedasLowercase:
      return row.siglas;

    case STRINGS.vehiculosLowercase:
      return row.nombre;

    case STRINGS.exentoLowercase:
      return row.nombre;

    case STRINGS.comprobanteLowercase:
      return row.nombre;

    case STRINGS.formaDePagoLowercaseURL:
      return row.descripcion; */

    /* ======================== // ENTIDADES // ======================== */

    /* case STRINGS.cuentaLowercase:
      return row.numero;

    case STRINGS.estacionesLowercase:
      return row.nombre;
 */
    /* ======================== // STORE // ======================== */
    case STRINGS.tarjeta_blancaLowercase:
      return 'bi-credit-card-2-front';

    case STRINGS.tarjeta_producidaLowercase:
      return 'bi-card-heading';

    case STRINGS.proveedorLowercase:
      return 'add_business';

    /* Others */

    case STRINGS.add:
      return 'note_add';

    default:
      return '';
  }
};

export { UtilsIcons };
