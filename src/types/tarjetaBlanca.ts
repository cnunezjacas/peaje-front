import type { PageQuery } from 'src/types/table';

export interface MonedaCostoTarjetaBlanca {
  id?: string;
  siglas?: string;
  nombre?: string;
}

export interface CostoTarjetaBlanca {
  id?: string;
  moneda_id: string;
  costo: number | string;
  moneda?: MonedaCostoTarjetaBlanca;
}

export interface TarjetaBlanca {
  id: string;
  codigo: string;
  descripcion?: string;
  balance?: number | string;
  sam?: boolean;
  costos?: CostoTarjetaBlanca[];
}

export interface CostoTarjetaBlancaPayload {
  moneda_id: string;
  costo: number;
}

export interface TarjetaBlancaPayload {
  codigo: string;
  descripcion?: string;
  balance?: number;
  sam?: boolean;
  costos?: CostoTarjetaBlancaPayload[];
}

export type TarjetaBlancaQuery = PageQuery;
