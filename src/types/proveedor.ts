import type { PageQuery } from 'src/types/table';

export interface Proveedor {
  id: string;
  codigo: string;
  nombre: string;
}

export interface ProveedorPayload {
  codigo: string;
  nombre: string;
}

export type ProveedorQuery = PageQuery;
