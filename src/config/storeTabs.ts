import { STRINGS } from 'utils/string.js';
import type { TabsGroupConfig } from 'src/types/tabs';

import AddTarjetaBlanca from 'src/pages/manage/store/tarjetaBlanca/add/AddTarjetaBlanca.vue';
import UpdateTarjetaBlanca from 'src/pages/manage/store/tarjetaBlanca/update/UpdateTarjetaBlanca.vue';
import TableTarjetaBlanca from 'src/pages/manage/store/tarjetaBlanca/table/TableTarjetaBlanca.vue';

import AddTarjetaProducida from 'src/pages/manage/store/tarjetaProducida/add/AddTarjetaProducida.vue';
import UpdateTarjetaProducida from 'src/pages/manage/store/tarjetaProducida/update/UpdateTarjetaProducida.vue';
import TableTarjetaProducida from 'src/pages/manage/store/tarjetaProducida/table/TableTarjetaProducida.vue';

import AddProveedor from 'src/pages/manage/store/proveedor/add/AddProveedor.vue';
import UpdateProveedor from 'src/pages/manage/store/proveedor/update/UpdateProveedor.vue';
import TableProveedor from 'src/pages/manage/store/proveedor/table/TableProveedor.vue';

import AddRecepcionTarjetaBlanca from 'src/pages/manage/store/recepcionTarjetaBlanca/add/AddRecepcionTarjetaBlanca.vue';
import TableRecepcionTarjetaBlanca from 'src/pages/manage/store/recepcionTarjetaBlanca/table/TableRecepcionTarjetaBlanca.vue';

import DialogAddSalidaTarjetaProducida from 'src/pages/manage/store/dialogsInsert/DialogAddSalidaTarjetaProducida.vue';

export const STORE_TABS: TabsGroupConfig = {
  exportAction: 'error',
  detailsAction: 'error',
  clearTableSelections: false,
  items: [
    {
      routeKey: STRINGS.tarjeta_blancaLowercase,
      addComponent: AddTarjetaBlanca,
      updateComponent: UpdateTarjetaBlanca,
      tableComponent: TableTarjetaBlanca,
    },
    {
      routeKey: STRINGS.tarjeta_producidaLowercase,
      addComponent: AddTarjetaProducida,
      updateComponent: UpdateTarjetaProducida,
      tableComponent: TableTarjetaProducida,
    },
    {
      routeKey: STRINGS.proveedorLowercase,
      addComponent: AddProveedor,
      updateComponent: UpdateProveedor,
      tableComponent: TableProveedor,
    },
    {
      routeKey: STRINGS.recepcion_de_tarjeta_blancaLowercase,
      addComponent: AddRecepcionTarjetaBlanca,
      tableComponent: TableRecepcionTarjetaBlanca,
    },
    {
      routeKey: STRINGS.salida_de_tarjeta_producidaLowercase,
      addComponent: DialogAddSalidaTarjetaProducida,
    },
  ],
};
