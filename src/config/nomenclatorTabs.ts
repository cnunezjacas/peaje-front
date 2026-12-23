import { STRINGS } from 'utils/string.js';
import type { TabsGroupConfig } from 'src/types/tabs';

import AddProvincia from 'src/pages/manage/nomenclator/provincia/add/AddProvincia.vue';
import UpdateProvincia from 'src/pages/manage/nomenclator/provincia/update/UpdateProvincia.vue';
import TableProvincia from 'src/pages/manage/nomenclator/provincia/table/TableProvincia.vue';

import AddMunicipio from 'src/pages/manage/nomenclator/municipio/add/AddMunicipio.vue';
import UpdateMunicipio from 'src/pages/manage/nomenclator/municipio/update/UpdateMunicipio.vue';
import TableMunicipio from 'src/pages/manage/nomenclator/municipio/table/TableMunicipio.vue';

import AddOrganismo from 'src/pages/manage/nomenclator/organismo/add/AddOrganismo.vue';
import UpdateOrganismo from 'src/pages/manage/nomenclator/organismo/update/UpdateOrganismo.vue';
import TableOrganismo from 'src/pages/manage/nomenclator/organismo/table/TableOrganismo.vue';

import AddBanco from 'src/pages/manage/nomenclator/banco/add/AddBanco.vue';
import UpdateBanco from 'src/pages/manage/nomenclator/banco/update/UpdateBanco.vue';
import TableBanco from 'src/pages/manage/nomenclator/banco/table/TableBanco.vue';

import AddTipoCuenta from 'src/pages/manage/nomenclator/tipoCuenta/add/AddTipoCuenta.vue';
import UpdateTipoCuenta from 'src/pages/manage/nomenclator/tipoCuenta/update/UpdateTipoCuenta.vue';
import TableTipoCuenta from 'src/pages/manage/nomenclator/tipoCuenta/table/TableTipoCuenta.vue';

import AddMoneda from 'src/pages/manage/nomenclator/moneda/add/AddMoneda.vue';
import UpdateMoneda from 'src/pages/manage/nomenclator/moneda/update/UpdateMoneda.vue';
import TableMoneda from 'src/pages/manage/nomenclator/moneda/table/TableMoneda.vue';

import AddVehiculo from 'src/pages/manage/nomenclator/vehiculo/add/AddVehiculo.vue';
import UpdateVehiculo from 'src/pages/manage/nomenclator/vehiculo/update/UpdateVehiculo.vue';
import TableVehiculo from 'src/pages/manage/nomenclator/vehiculo/table/TableVehiculo.vue';

import AddExento from 'src/pages/manage/nomenclator/exento/add/AddExento.vue';
import UpdateExento from 'src/pages/manage/nomenclator/exento/update/UpdateExento.vue';
import TableExento from 'src/pages/manage/nomenclator/exento/table/TableExento.vue';

import AddComprobante from 'src/pages/manage/nomenclator/comprobante/add/AddComprobante.vue';
import UpdateComprobante from 'src/pages/manage/nomenclator/comprobante/update/UpdateComprobante.vue';
import TableComprobante from 'src/pages/manage/nomenclator/comprobante/table/TableComprobante.vue';

import AddFormaDePago from 'src/pages/manage/nomenclator/fdp/add/AddFormaDePago.vue';
import UpdateFormaDePago from 'src/pages/manage/nomenclator/fdp/update/UpdateFormaDePago.vue';
import TableFormaDePago from 'src/pages/manage/nomenclator/fdp/table/TableFormaDePago.vue';

export const NOMENCLATOR_TABS: TabsGroupConfig = {
  exportAction: 'excel',
  detailsAction: 'dialog',
  clearTableSelections: true,
  defaultRefreshMethod: 'UpdateTable',
  items: [
    {
      routeKey: STRINGS.provinciaLowercase,
      addComponent: AddProvincia,
      updateComponent: UpdateProvincia,
      tableComponent: TableProvincia,
      refreshMethod: 'init',
    },
    {
      routeKey: STRINGS.municipioLowercase,
      addComponent: AddMunicipio,
      updateComponent: UpdateMunicipio,
      tableComponent: TableMunicipio,
      refreshMethod: 'init',
    },
    {
      routeKey: STRINGS.organismoLowercase,
      addComponent: AddOrganismo,
      updateComponent: UpdateOrganismo,
      tableComponent: TableOrganismo,
    },
    {
      routeKey: STRINGS.bancoLowercase,
      addComponent: AddBanco,
      updateComponent: UpdateBanco,
      tableComponent: TableBanco,
    },
    {
      routeKey: STRINGS.tipoCuentaLowercaseURL,
      addComponent: AddTipoCuenta,
      updateComponent: UpdateTipoCuenta,
      tableComponent: TableTipoCuenta,
    },
    {
      routeKey: STRINGS.monedasLowercase,
      addComponent: AddMoneda,
      updateComponent: UpdateMoneda,
      tableComponent: TableMoneda,
    },
    {
      routeKey: STRINGS.vehiculosLowercase,
      addComponent: AddVehiculo,
      updateComponent: UpdateVehiculo,
      tableComponent: TableVehiculo,
    },
    {
      routeKey: STRINGS.exentoLowercase,
      addComponent: AddExento,
      updateComponent: UpdateExento,
      tableComponent: TableExento,
    },
    {
      routeKey: STRINGS.comprobanteLowercase,
      addComponent: AddComprobante,
      updateComponent: UpdateComprobante,
      tableComponent: TableComprobante,
    },
    {
      routeKey: STRINGS.formaDePagoLowercaseURL,
      addComponent: AddFormaDePago,
      updateComponent: UpdateFormaDePago,
      tableComponent: TableFormaDePago,
    },
  ],
};
