import type { PageQuery } from 'src/types/table';

export interface Municipio {
  id: string;
  _id?: string;
  nombre: string;
  codigo: number;
  provincia_id?: string;
  provincia?: { id?: string; nombre: string };
}

export interface MunicipioPayload {
  nombre: string;
  codigo: number;
  provincia_id: string;
}

export interface MunicipioQuery extends PageQuery {
  provincia_id?: string;
}
