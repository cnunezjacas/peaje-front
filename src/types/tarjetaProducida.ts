import type { PageQuery } from 'src/types/table';

export type ModeloTarjeta = 'CLIENTE' | 'LLAVE' | 'OPERADOR';
export type CategoriaTarjeta = 'ABONADO' | 'ABONADO_LOCAL' | 'EXENTO';

export interface MonedaTarjetaProducida {
  id?: string;
  _id?: string;
  siglas?: string;
  nombre?: string;
}

export interface TarjetaProducida {
  id: string;
  codigo: string;
  descripcion?: string;
  modelo: ModeloTarjeta;
  categoria: CategoriaTarjeta;
  balance?: number | string;
  precio_venta?: number | string;
  moneda_id?: string;
  moneda?: MonedaTarjetaProducida;
  anverso?: string | null;
  fichero_chip?: string | null;
  bin?: string | null;
  expira?: boolean;
  mostrar_moneda?: boolean;
  importe?: boolean;
  sam?: boolean;
}

export interface TarjetaProducidaPayload {
  codigo: string;
  descripcion: string;
  modelo: ModeloTarjeta;
  categoria: CategoriaTarjeta;
  balance: number;
  precio_venta: number;
  moneda_id: string;
  anverso: string | null;
  fichero_chip: string | null;
  bin: string | null;
  expira: boolean;
  mostrar_moneda: boolean;
  importe: boolean;
  sam: boolean;
}

export type TarjetaProducidaQuery = PageQuery;
