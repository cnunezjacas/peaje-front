//import { useQuery } from '@tanstack/vue-query';
//import { type Ref } from 'vue';
import { api } from 'src/boot/axios';

export interface IProvincia {
  id: string;
  nombre: string;
  codigo: string;
}

export const ProvinciaService = {
  create: async (provincia: Omit<IProvincia, 'id'>): Promise<IProvincia> => {
    const response = await api.post('/provincias', provincia);
    return response.data;
  },
};
