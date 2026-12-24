export interface TipoCuenta {
  id: string;
  _id?: string;
  nombre: string;
  codigo: string;
}

export interface TipoCuentaPayload {
  nombre: string;
  codigo: string;
}
