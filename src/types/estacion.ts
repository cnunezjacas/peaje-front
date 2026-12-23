import type { PageQuery } from 'src/types/table';
import type { Cuenta } from 'src/types/cuenta';

export interface EstacionUbicacion {
  id?: string;
  _id?: string;
  nombre?: string;
  codigo?: number;
}

export interface Estacion {
  id: string;
  _id?: string;
  codigo: string;
  nombre: string;
  direccion: string;
  provincia_id?: string;
  municipio_id?: string;
  provincia?: EstacionUbicacion;
  municipio?: EstacionUbicacion;
  telefonos?: string[];
  nit?: number | string;
  cuenta_cup_id?: string;
  cuentaCuc?: Cuenta | null;
  cuentaCup?: Cuenta | null;
}

export interface EstacionPayload {
  codigo: string;
  nombre: string;
  direccion: string;
  provincia_id: string;
  municipio_id: string;
  telefonos: string[];
  nit: number;
  cuenta_cup_id: string;
}

export type EstacionQuery = PageQuery;
