export type ModuleView = 'nomenclator' | 'entity' | 'store';

export interface NavigationNode {
  type?: 'separator';
  id?: string;
  label?: string;
  icon?: string;
  view?: ModuleView;
  breadcrumb?: string;
  roles?: string[];
  children?: NavigationNode[];
}
