import { STRINGS } from 'src/utils/strings';
import type { TabsGroupConfig } from 'src/types/tabs';

import AddCuenta from 'src/pages/manage/entity/cuenta/add/AddCuenta.vue';
import UpdateCuenta from 'src/pages/manage/entity/cuenta/update/UpdateCuenta.vue';
import TableCuenta from 'src/pages/manage/entity/cuenta/table/TableCuenta.vue';

import AddEstacion from 'src/pages/manage/entity/estacion/add/AddEstacion.vue';
import UpdateEstacion from 'src/pages/manage/entity/estacion/update/UpdateEstacion.vue';
import TableEstacion from 'src/pages/manage/entity/estacion/table/TableEstacion.vue';

import DialogAddAreaTrabajo from 'src/pages/manage/entity/dialogsInsert/DialogAddAreaTrabajo.vue';
import DialogAddPuntosDeVenta from 'src/pages/manage/entity/dialogsInsert/DialogAddPuntosDeVenta.vue';
import DialogAddTerminal from 'src/pages/manage/entity/dialogsInsert/DialogAddTerminal.vue';
import DialogAddOperador from 'src/pages/manage/entity/dialogsInsert/DialogAddOperador.vue';
import DialogAddCliente from 'src/pages/manage/entity/dialogsInsert/DialogAddCliente.vue';
import DialogAddTramitador from 'src/pages/manage/entity/dialogsInsert/DialogAddTramitador.vue';

export const ENTITY_TABS: TabsGroupConfig = {
  exportAction: 'warning',
  detailsAction: 'dialog',
  clearTableSelections: true,
  items: [
    {
      routeKey: STRINGS.accountKey,
      addComponent: AddCuenta,
      updateComponent: UpdateCuenta,
      tableComponent: TableCuenta,
    },
    {
      routeKey: STRINGS.stationKey,
      addComponent: AddEstacion,
      updateComponent: UpdateEstacion,
      tableComponent: TableEstacion,
    },
    {
      routeKey: STRINGS.workAreaKey,
      addComponent: DialogAddAreaTrabajo,
    },
    {
      routeKey: STRINGS.pointOfSaleKey,
      addComponent: DialogAddPuntosDeVenta,
    },
    {
      routeKey: STRINGS.terminalKey,
      addComponent: DialogAddTerminal,
    },
    {
      routeKey: STRINGS.operatorKey,
      addComponent: DialogAddOperador,
    },
    {
      routeKey: STRINGS.clientKey,
      addComponent: DialogAddCliente,
    },
    {
      routeKey: STRINGS.processorKey,
      addComponent: DialogAddTramitador,
    },
  ],
};
