export interface Organismo {
  id: string;
  _id?: string;
  nombre: string;
  siglas: string;
}

export interface OrganismoPayload {
  nombre: string;
  siglas: string;
}
