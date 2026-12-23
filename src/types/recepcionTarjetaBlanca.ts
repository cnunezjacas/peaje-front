import type { PageQuery } from 'src/types/table';

export interface ProductoRecepcion {
  id?: string;
  codigo?: string;
  descripcion?: string;
}

export interface ProveedorRecepcion {
  id?: string;
  codigo?: string;
  nombre?: string;
}

export interface MonedaRecepcion {
  id?: string;
  _id?: string;
  siglas?: string;
  nombre?: string;
}

export interface RecepcionTarjetaBlanca {
  id: string;
  numero: string;
  fecha: string;
  producto_id?: string;
  producto?: ProductoRecepcion;
  cantidad: number;
  proveedor_id?: string;
  proveedor?: ProveedorRecepcion;
  existencias?: number;
  no_factura?: string | null;
  moneda_cheque_id?: string | null;
  moneda_cheque?: MonedaRecepcion | null;
  cheque?: number | string | null;
  moneda_costo_id?: string | null;
  moneda_costo?: MonedaRecepcion | null;
  costos?: number | string | null;
  registrado?: string | null;
}

export interface RecepcionTarjetaBlancaPayload {
  numero: string;
  fecha: string;
  producto_id: string;
  cantidad: number;
  proveedor_id: string;
  existencias: number;
  no_factura: string | null;
  moneda_cheque_id: string | null;
  cheque: number | null;
  moneda_costo_id: string | null;
  costos: number | null;
  registrado: string | null;
}

export type RecepcionTarjetaBlancaQuery = PageQuery;
