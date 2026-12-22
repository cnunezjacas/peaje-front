export interface Comprobante {
  id: string;
  _id?: string;
  nombre: string;
  codigo: string;
  valor: number;
  nomenclador?: number;
  moneda?: { id?: string; siglas?: string };
}

export interface ComprobantePayload {
  nombre: string;
  codigo: string;
  valor: number;
  moneda_id: string;
}
