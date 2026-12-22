export interface Moneda {
  id: string;
  _id?: string;
  nombre: string;
  siglas: string;
  nomenclador: number;
  tasa: number;
  condor: string;
  moneda: string;
}

export interface MonedaPayload {
  nombre: string;
  siglas: string;
  nomenclador: number;
  tasa: number;
  condor: string;
  moneda: string;
}
