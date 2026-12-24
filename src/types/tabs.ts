import type { Component } from 'vue';

export type TableRefreshMethod = 'init' | 'UpdateTable';

export type ExportAction = 'excel' | 'warning' | 'error';

export type DetailsAction = 'dialog' | 'error';

export interface TabsItemConfig {
  routeKey: string;
  addComponent: Component;
  updateComponent?: Component;
  tableComponent?: Component;
  refreshMethod?: TableRefreshMethod;
}

export interface TabsGroupConfig {
  items: TabsItemConfig[];
  exportAction: ExportAction;
  detailsAction: DetailsAction;
  clearTableSelections: boolean;
  defaultRefreshMethod?: TableRefreshMethod;
}
