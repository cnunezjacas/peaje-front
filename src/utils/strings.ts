/**
 * Textos de la interfaz (valores en español) y claves de dominio.
 * Las claves van en inglés camelCase; los valores visibles se mantienen en español.
 * Las URLs de la API viven en `src/config/apiEndpoints.ts`.
 * Las constantes de UI (versión, tamaños, clases) viven en `src/config/ui.ts`.
 */
export const STRINGS = {
  // ===== Aplicación y navegación =====
  appName: 'CUBAPEAJE',
  management: 'Gestión',
  bankManagement: 'Gestión Banco',
  nomenclator: 'Nomenclador',
  entity: 'entidad',
  store: 'almacén',
  components: 'componentes',
  reports: 'reportes',
  report: 'reporte',
  help: 'Ayuda',
  logout: 'Cerrar Sección',
  search: 'Buscar...',
  loading: 'Cargando...',
  themeLight: 'Tema claro',
  themeDark: 'Tema oscuro',

  // ===== Acciones =====
  add: 'Adicionar',
  edit: 'Modificar',
  delete: 'Eliminar',
  details: 'Detalles',
  export: 'Exportar',
  update: 'Actualizar',
  save: 'Guardar',
  close: 'Cerrar',
  accept: 'Aceptar',
  cancel: 'Cancelar',

  // ===== Estados =====
  active: 'Activo',
  inactive: 'Inactivo',
  yes: 'SI',
  no: 'NO',

  // ===== Campos genéricos =====
  id: 'ID',
  name: 'Nombre',
  code: 'Código',
  codeField: 'codigo',
  date: 'Fecha',
  phone: 'Teléfono',
  address: 'Dirección',
  email: 'Correo',
  acronym: 'Siglas',
  abbreviation: 'Sigla',
  number: 'Número',
  product: 'Producto',
  amount: 'Cantidad',
  inventory: 'Existencias',
  check: 'Cheque',
  cost: 'Costo',
  category: 'Categoría',
  model: 'Modelo',
  description: 'Descripción',
  value: 'Valor',
  balance: 'Balance',
  authorizedRegistrarName: 'Nombre del registrador autorizado',

  // ===== Nombres de módulos =====
  province: 'Provincia',
  municipality: 'Municipio',
  organism: 'Organismo',
  bank: 'Banco',
  currency: 'Moneda',
  vehicle: 'Vehículo',
  exempt: 'Exento',
  voucher: 'Comprobante',
  paymentMethod: 'Forma de pago',
  accountType: 'Tipo de cuenta',
  account: 'Cuenta',
  station: 'Estación',
  supplier: 'Proveedor',
  client: 'Cliente',
  workAreaTitle: 'Áreas de trabajo',
  pointOfSaleTitle: 'Puntos de ventas',
  terminalTitle: 'Terminal',
  operatorTitle: 'Operadores',
  clientTitle: 'Clientes',
  processorTitle: 'Tramitador',
  whiteCardTitle: 'Tarjeta blanca',
  producedCardTitle: 'Tarjeta producida',
  whiteCardReceptionTitle: 'Recepción de tarjeta blanca',

  // ===== Claves de dominio (se usan en rutas y mapas; no cambiar sus valores) =====
  nomenclatorGroupKey: 'gestion_nomencladores',
  entityGroupKey: 'gestion_entidad',
  storeGroupKey: 'gestion_almacen',
  bankGroupKey: 'gestion_banco',
  provinceKey: 'provincia',
  municipalityKey: 'municipio',
  organismKey: 'organismo',
  bankKey: 'banco',
  currencyKey: 'moneda',
  vehicleKey: 'vehiculo',
  exemptKey: 'exento',
  voucherKey: 'comprobante',
  paymentMethodKey: 'formaDePago',
  paymentMethodText: 'forma de pago',
  accountTypeKey: 'tipoCuenta',
  accountTypeText: 'tipo de cuenta',
  accountKey: 'cuenta',
  stationKey: 'estaciones',
  workAreaKey: 'areasDeTrabajo',
  pointOfSaleKey: 'puntosDeVentas',
  terminalKey: 'terminal',
  operatorKey: 'operadores',
  clientKey: 'clientes',
  processorKey: 'tramitador',
  whiteCardKey: 'tarjetaBlanca',
  producedCardKey: 'tarjetaProducida',
  supplierKey: 'proveedor',
  whiteCardReceptionKey: 'recepcionDeTarjetaBlanca',

  // ===== Campos: moneda, vehículo y comprobante =====
  exchangeRate: 'Tasa de cambio',
  condorId: 'ID Condor',
  baseCurrency: 'Moneda base',
  tollRate: 'Tasa de peajes',

  // ===== Campos: estación =====
  stationName: 'Nombre estación',
  stationNit: 'NIT',
  nit: 'Nit',
  holder: 'Titular',
  accountNumber: 'Número de cuenta',
  accountCUC: 'Cuenta CUC',
  accountCUP: 'Cuenta CUP',
  cuc: 'CUC',
  cup: 'CUP',
  parameters: 'Parámetros:',
  localSubscribers: 'Abonados Locales',
  cards: 'Tarjetas',

  // ===== Campos: área de trabajo =====
  producedCards: 'Tarjetas producidas',

  // ===== Campos: terminal =====
  terminalNumber: 'No. Terminal',
  terminalInventoryNumber: 'No. Inventario',
  terminalStatus: 'Estado:',
  terminalBroken: 'Roto',
  terminalPointOfSale: 'Punto de Venta',
  lastCollection: 'Última colecta',
  daysWithoutCollection: 'Días sin colecta',
  accessCode: 'Código de acceso',
  terminalDetails: 'Detalles:',

  // ===== Campos: operador =====
  operatorFullName: 'Nombre y apellidos',
  operatorAlias: 'Alias',
  operatorStatus: 'Estado',

  // ===== Campos: punto de venta =====
  booth: 'Cabina',
  dispenserIp: 'IP de la Gaveta',
  barrierIp: 'IP de Barrera',
  maxDaysWithoutCollection: 'Máximo días sin colectar',
  maxShiftDuration: 'Duración máxima del turno(h)',

  // ===== Campos: cliente =====
  organismLabel: 'Organismo:',
  taxId: 'ID Tributaria',
  commercialRegistry: 'Registro Comercial',
  mercantileRegistry: 'Registro mercantil',

  // ===== Campos: tramitador =====
  processorFullName: 'Nombre y Apellidos',

  // ===== Campos: almacén =====
  sam: 'SAM',
  salePrice: 'Precio de venta',
  bin: 'BIN',
  invoiceNumber: 'No. factura',
  registered: 'Registrado',
  cardFront: 'Anverso',
  chipFile: 'Fichero chip',

  // ===== Tablas =====
  rowsPerPageLabel: 'Registros por página',
  pageNumberLabel: 'Número de páginas',
  noDataAvailable: 'No hay datos disponibles',
  noRowSelected: 'No hay fila seleccionada',
  tableUpdateError: 'Error: No se ha podido actualizar la tabla',
  selectionError: 'Problemas en la selección',
  tableUpdated: 'Tabla actualizada correctemente!',

  // ===== Resultados de operaciones =====
  errorFetch: 'Error cargando datos:',
  successDelete: 'Elemento eliminado(a) con éxito',
  errorDelete: 'Error al eliminar item',
  successAdd: 'añadido(a) con éxito',
  errorAdd: 'Error al añadir',
  successEdit: 'actualizado(a) con éxito',
  errorEdit: 'Error al actualizar',
  exportSuccess: 'Exportación exitosa',
  exportError: 'Error de exportación',
  tablesLoadError: 'Problemas al intentar cargar las tablas. Por favor, intenta nuevamente.',
  deleteConfirmMasculine: '¿Está seguro de eliminar el ',
  deleteConfirmFeminine: '¿Está seguro de eliminar la ',
  deleteMultipleConfirm: '¿Está seguro de eliminar los elementos seleccionados?',
  deleteMultipleSuccess: 'Elementos eliminados con éxito',
  deletePartialError: 'Algunos elementos no se pudieron eliminar',
  selectedItems: 'elementos seleccionados',

  // ===== Validaciones de formularios =====
  inputEmpty: 'El campo no puede estar vacío',
  onlyLetters: 'El campo solo puede contener letras',
  lettersAndNumbers: 'El campo solo puede contener letras y números',
  onlyUppercase: 'El campo solo puede contener letras Mayúsculas',
  uppercaseAndNumbers: 'El campo solo puede contener letras mayúsculas y números',
  onlyNumbers: 'El campo solo puede contener números naturales',
  numbersAndHyphen: 'El campo solo puede contener números y guiones',
  onlyAddress: 'El campo no puede contener simbolos, ejemplo de algunos [@$&%=¿?ç|º¡!]',
  condorIdFormat: 'El campo solo puede contener números y letras mayúsculas (S ó N)',
  bankCardFormat:
    'El campo solo puede contener 4 bloques de 4 números separados por guiones o juntos',
  positiveDecimal: 'Ingrese un decimal positivo',
  phoneFormat: 'El campo solo puede contener números así como operador (+) al inicio',
  nickname:
    'Este campo solo acepta caracteres como [a-z,A-Z,0-9,_-] debe presentar de 3 a 15 caracteres.',
  ipFormat: 'Ingrese una IP válida, ejemplo: 192.168.1.1',
  emailFormat: 'Ingrese un correo válido: Ejemplo: ruky_99@@gmail.com',
  codeFormat: 'El campo debe tener 3 letras mayúsculas, un guion y números',

  // ===== Errores y avisos =====
  duplicateCode: 'El código ya existe en la base de datos. Por favor, usa otro código.',
  duplicateBankAccount:
    'El número de cuenta ingresado ya existe para este banco a nombre de otro cliente.',
  duplicateAcronym: 'Las siglas ya existen en la base de datos. Por favor, usa otras siglas.',
  noMunicipalities: 'No hay existencia de municipios para la provincia',
} as const;
