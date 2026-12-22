export interface Banco {
  id: string;
  _id?: string;
  nombre: string;
  codigo: string;
  detalles: string;
}

export interface BancoPayload {
  nombre: string;
  codigo: string;
  detalles: string;
}
