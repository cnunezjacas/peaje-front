import { STRINGS } from 'src/utils/strings';

/**
 * Iconos por módulo (clave del módulo en STRINGS o id del nodo de navegación).
 * Esta es la fuente única: cambia un icono aquí y se actualizan el menú,
 * las rutas y los breadcrumbs.
 */
export const MODULE_ICONS: Record<string, string> = {
  // Nomencladores
  [STRINGS.provinceKey]: 'bi-geo-alt-fill',
  [STRINGS.municipalityKey]: 'bi-geo-alt',
  [STRINGS.organismKey]: 'bi-building',
  [STRINGS.accountTypeKey]: 'bi-credit-card',
  [STRINGS.bankKey]: 'bi-bank',
  [STRINGS.currencyKey]: 'bi-coin',
  [STRINGS.vehicleKey]: 'bi-car-front',
  [STRINGS.exemptKey]: 'bi-collection',
  [STRINGS.voucherKey]: 'bi-receipt-cutoff',
  [STRINGS.paymentMethodKey]: 'bi-cash-coin',

  // Entidades
  [STRINGS.accountKey]: 'bi-person-lines-fill',
  [STRINGS.stationKey]: 'bi-cloud-sun',
  [STRINGS.workAreaKey]: 'bi-cone-striped',
  [STRINGS.pointOfSaleKey]: 'bi-shop-window',
  [STRINGS.terminalKey]: 'bi-buildings',
  [STRINGS.operatorKey]: 'bi-person-video3',
  [STRINGS.clientKey]: 'bi-people-fill',
  [STRINGS.processorKey]: 'bi-person-raised-hand',

  // Almacén
  [STRINGS.whiteCardKey]: 'bi-credit-card-2-front',
  [STRINGS.producedCardKey]: 'bi-card-heading',
  [STRINGS.supplierKey]: 'add_business',
  [STRINGS.whiteCardReceptionKey]: 'bi-postcard',

  // Módulos del menú pendientes de implementar
  orden_de_trabajo: 'bi-card-checklist',
  tarjeta: 'bi-card-heading',
  transaccion: 'bi-minecart-loaded',
  facturación: 'bi-currency-exchange',
  contabilizacion: 'bi-ui-checks',
  colecta: 'bi-safe',
};

/**
 * Iconos de grupos de navegación y acciones comunes.
 */
export const UI_ICONS: Record<string, string> = {
  [STRINGS.nomenclatorGroupKey]: 'bi-boxes',
  [STRINGS.entityGroupKey]: 'bi-house-gear',
  [STRINGS.storeGroupKey]: 'bi-shop',
  [STRINGS.bankGroupKey]: 'folder',
  [STRINGS.components]: 'bi-box',
  [STRINGS.reports]: 'bi-file-earmark-pdf',
  [STRINGS.report]: 'bi-file-earmark-pdf',

  [STRINGS.add]: 'note_add',
  [STRINGS.edit]: 'edit',
  [STRINGS.delete]: 'delete',
  [STRINGS.export]: 'picture_as_pdf',
  [STRINGS.details]: 'receipt_long',
  [STRINGS.update]: 'update',
};

/** Devuelve el icono de un módulo, grupo o acción. */
const UtilsIcons = (key: string): string => MODULE_ICONS[key] ?? UI_ICONS[key] ?? '';

export { UtilsIcons };
