import { STRINGS } from './string';

const UtilsDelete = (category: string, row: Record<string, any>): string => {
  switch (category) {
    /* ======================== // NOMENCLADORES // ======================== */

    case STRINGS.provinciaLowercase:
      return row.nombre;

    case STRINGS.municipioLowercase:
      return row.nombre;

    case STRINGS.organismoLowercase:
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
      return row.descripcion;

    /* ======================== // ENTIDADES // ======================== */

    case STRINGS.cuentaLowercase:
      return row.numero;

    case STRINGS.estacionesLowercase:
      return row.nombre;

    /* ======================== // STORE // ======================== */
    case STRINGS.tarjeta_blancaLowercase:
      return row.codigo;

    case STRINGS.tarjeta_producidaLowercase:
      return row.codigo;

    case STRINGS.proveedorLowercase:
      return row.nombre;

    case STRINGS.recepcion_de_tarjeta_blancaLowercase:
      return row.numero;

    default:
      return '';
  }
};

export { UtilsDelete };
