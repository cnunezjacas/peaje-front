import { STRINGS } from 'src/utils/strings';
import { ProvinciaService } from './provincia.service';
import { MunicipioService } from './municipio.service';
import { OrganismoService } from './organismo.service';
import { BancoService } from './banco.service';
import { MonedaService } from './moneda.service';
import { VehiculoService } from './vehiculo.service';
import { ExentoService } from './exento.service';
import { ComprobanteService } from './comprobante.service';
import { FormaDePagoService } from './formaDePago.service';
import { TipoCuentaService } from './tipoCuenta.service';
import { CuentaService } from './cuenta.service';
import { EstacionService } from './estacion.service';
import { TarjetaBlancaService } from './tarjetaBlanca.service';
import { TarjetaProducidaService } from './tarjetaProducida.service';
import { ProveedorService } from './proveedor.service';
import { RecepcionTarjetaBlancaService } from './recepcionTarjetaBlanca.service';

interface RemovableService {
  remove(id: string): Promise<void>;
}

/**
 * Mapa de categorías a servicios con `remove`.
 * Agregar un módulo nuevo a la eliminación genérica requiere solo una entrada aquí.
 */
export const DELETE_SERVICES: Record<string, RemovableService> = {
  // NOMENCLADORES
  [STRINGS.provinceKey]: ProvinciaService,
  [STRINGS.municipalityKey]: MunicipioService,
  [STRINGS.organismKey]: OrganismoService,
  [STRINGS.bankKey]: BancoService,
  [STRINGS.currencyKey]: MonedaService,
  [STRINGS.vehicleKey]: VehiculoService,
  [STRINGS.exemptKey]: ExentoService,
  [STRINGS.voucherKey]: ComprobanteService,
  [STRINGS.paymentMethodKey]: FormaDePagoService,
  [STRINGS.accountTypeKey]: TipoCuentaService,
  // ENTIDADES
  [STRINGS.stationKey]: EstacionService,
  [STRINGS.accountKey]: CuentaService,
  // ALMACÉN
  [STRINGS.whiteCardKey]: TarjetaBlancaService,
  [STRINGS.producedCardKey]: TarjetaProducidaService,
  [STRINGS.supplierKey]: ProveedorService,
  [STRINGS.whiteCardReceptionKey]: RecepcionTarjetaBlancaService,
};

/**
 * Elimina un recurso por categoría e id.
 * Devuelve `false` si la categoría no tiene servicio de borrado.
 */
export async function deleteResource(category: string, id: string): Promise<boolean> {
  const service = DELETE_SERVICES[category];
  if (!service) return false;
  await service.remove(id);
  return true;
}

export interface DeleteManyResult {
  deleted: number;
  failed: number;
  unsupported: boolean;
}

/**
 * Elimina varios recursos de una categoría. Continúa aunque falle alguno
 * y devuelve cuántos se eliminaron y cuántos fallaron.
 */
export async function deleteManyResources(
  category: string,
  ids: string[],
): Promise<DeleteManyResult> {
  const service = DELETE_SERVICES[category];
  if (!service) return { deleted: 0, failed: ids.length, unsupported: true };

  let deleted = 0;
  let failed = 0;

  for (const id of ids) {
    try {
      await service.remove(id);
      deleted += 1;
    } catch (error) {
      failed += 1;
      console.error(`Error al eliminar ${category}/${id}:`, error);
    }
  }

  return { deleted, failed, unsupported: false };
}
