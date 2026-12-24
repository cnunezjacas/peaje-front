export interface Vehiculo {
  id: string;
  _id?: string;
  nombre: string;
  codigo: string;
  tasa: number;
  nomenclador: number;
}

export interface VehiculoPayload {
  nombre: string;
  codigo: string;
  tasa: number;
  nomenclador: number;
}
