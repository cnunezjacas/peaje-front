import { MonedaService } from 'src/services/manage/moneda.service';
import { BancoService } from 'src/services/manage/banco.service';
import { TipoCuentaService } from 'src/services/manage/tipoCuenta.service';
import { ProvinciaService } from 'src/services/manage/provincia.service';
import { OrganismoService } from 'src/services/manage/organismo.service';
import { MunicipioService } from 'src/services/manage/municipio.service';
import type { Provincia } from 'src/types/provincia';
import type { Organismo } from 'src/types/organismo';
import type { Municipio } from 'src/types/municipio';

const CATALOG_LIMIT = 100000;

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
  codigo?: string;
}

export const CatalogoService = {
  getMonedas: async (): Promise<IMoneda[]> => {
    const result = await MonedaService.list({ page: 1, limit: CATALOG_LIMIT });
    return result.items;
  },
  getBancos: async (): Promise<IBanco[]> => {
    const result = await BancoService.list({ page: 1, limit: CATALOG_LIMIT });
    return result.items;
  },
  getTiposCuenta: async (): Promise<ITipoCuenta[]> => {
    const result = await TipoCuentaService.list({ page: 1, limit: CATALOG_LIMIT });
    return result.items;
  },
  getProvincias: async (): Promise<Provincia[]> => {
    const result = await ProvinciaService.list({ page: 1, limit: CATALOG_LIMIT });
    return result.items;
  },
  getOrganismos: async (): Promise<Organismo[]> => {
    const result = await OrganismoService.list({ page: 1, limit: CATALOG_LIMIT });
    return result.items;
  },
  getMunicipios: async (provinciaId?: string): Promise<Municipio[]> => {
    const result = await MunicipioService.list({
      page: 1,
      limit: CATALOG_LIMIT,
      provincia_id: provinciaId,
    });
    return result.items;
  },
};
