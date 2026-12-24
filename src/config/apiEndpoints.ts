/**
 * Rutas relativas de la API por recurso.
 * La URL base se configura con `VITE_API_URL` en `src/boot/axios.ts`.
 */
export const API_ENDPOINTS = {
  // Nomencladores
  province: '/provincias',
  municipality: '/municipios',
  organism: '/organismos',
  bank: '/bancos',
  accountType: '/tipos-cuenta',
  currency: '/monedas',
  vehicle: '/vehiculos',
  paymentMethod: '/formas-pago',
  exempt: '/exentos',
  voucher: '/comprobantes',
  // Entidades
  account: '/cuentas',
  station: '/estaciones',
  // Almacén
  whiteCard: '/tarjetas-blancas',
  producedCard: '/tarjetas-producidas',
  supplier: '/proveedores',
  whiteCardReception: '/recepciones-tarjeta-blanca',
} as const;
