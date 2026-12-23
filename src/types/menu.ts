export interface MenuItem {
  id?: string;
  idPadre?: string;
  label?: string;
  icon?: string;
  level?: number;
  type?: string;
  children?: MenuItem[];
}
