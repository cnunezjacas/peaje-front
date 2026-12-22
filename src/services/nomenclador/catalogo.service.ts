import { api } from 'src/boot/axios';
import { STRINGS } from 'src/utils/string';

export interface IMoneda {
  id: string;
  _id?: string;
  siglas: string;
  tasa?: number;
}

export interface IBanco {
  id: string;
  _id?: string;
  codigo: string;
}

export interface ITipoCuenta {
  id: string;
  _id?: string;
  nombre: string;
}

export const CatalogoService = {
  getMonedas: async (): Promise<IMoneda[]> => {
    const response = await api.get<IMoneda[]>(STRINGS.urlApiMoneda);
    return response.data;
  },
  getBancos: async (): Promise<IBanco[]> => {
    const response = await api.get<IBanco[]>(STRINGS.urlApiBanco);
    return response.data;
  },
  getTiposCuenta: async (): Promise<ITipoCuenta[]> => {
    const response = await api.get<ITipoCuenta[]>(STRINGS.urlApiTipoCuenta);
    return response.data;
  },
};
