export interface Provincia {
  id: string;
  _id?: string;
  nombre: string;
  codigo: number;
}

export interface ProvinciaPayload {
  nombre: string;
  codigo: number;
}

export interface ProvinciaQuery {
  search?: string;
  page?: number;
  limit?: number;
}

export interface ProvinciaPage {
  items: Provincia[];
  total: number;
  page: number;
  limit: number;
}
