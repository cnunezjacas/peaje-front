export interface Exento {
  id: string;
  _id?: string;
  nombre: string;
  codigo: string;
  nomenclador: number;
  detalles: string;
}

export interface ExentoPayload {
  nombre: string;
  codigo: string;
  nomenclador: number;
  detalles: string;
}
