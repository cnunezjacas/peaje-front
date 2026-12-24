export interface FormaDePago {
  id: string;
  _id?: string;
  descripcion: string;
  nomenclador: number;
  detalles: string;
}

export interface FormaDePagoPayload {
  descripcion: string;
  nomenclador: number;
  detalles: string;
}
