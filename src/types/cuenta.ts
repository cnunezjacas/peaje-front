import type { PageQuery } from 'src/types/table';

export interface CuentaBanco {
  id?: string;
  _id?: string;
  nombre?: string;
  codigo?: string;
}

export interface CuentaTipo {
  id?: string;
  _id?: string;
  nombre?: string;
  codigo?: string;
}

export interface Cuenta {
  id: string;
  _id?: string;
  numero: string;
  titular: string;
  banco_id?: string;
  tipo_id?: string;
  banco?: CuentaBanco;
  tipo?: CuentaTipo;
}

export interface CuentaPayload {
  numero: string;
  titular: string;
  banco_id: string;
  tipo_id: string;
}

export interface CuentaQuery extends PageQuery {
  banco_id?: string;
  tipo_id?: string;
}
