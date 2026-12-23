import { STRINGS } from 'utils/string.js';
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
      routeKey: STRINGS.cuentaLowercase,
      addComponent: AddCuenta,
      updateComponent: UpdateCuenta,
      tableComponent: TableCuenta,
    },
    {
      routeKey: STRINGS.estacionesLowercase,
      addComponent: AddEstacion,
      updateComponent: UpdateEstacion,
      tableComponent: TableEstacion,
    },
    {
      routeKey: STRINGS.areasDeTrabajoLowercase,
      addComponent: DialogAddAreaTrabajo,
    },
    {
      routeKey: STRINGS.puntosDeVentasLowercase,
      addComponent: DialogAddPuntosDeVenta,
    },
    {
      routeKey: STRINGS.terminalLowercase,
      addComponent: DialogAddTerminal,
    },
    {
      routeKey: STRINGS.operadoresLowercase,
      addComponent: DialogAddOperador,
    },
    {
      routeKey: STRINGS.clientesLowercase,
      addComponent: DialogAddCliente,
    },
    {
      routeKey: STRINGS.tramitadorLowercase,
      addComponent: DialogAddTramitador,
    },
  ],
};
