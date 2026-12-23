import { STRINGS } from 'src/utils/string';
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
  [STRINGS.provinciaLowercase]: ProvinciaService,
  [STRINGS.municipioLowercase]: MunicipioService,
  [STRINGS.organismoLowercase]: OrganismoService,
  [STRINGS.bancoLowercase]: BancoService,
  [STRINGS.monedasLowercase]: MonedaService,
  [STRINGS.vehiculosLowercase]: VehiculoService,
  [STRINGS.exentoLowercase]: ExentoService,
  [STRINGS.comprobanteLowercase]: ComprobanteService,
  [STRINGS.formaDePagoLowercaseURL]: FormaDePagoService,
  [STRINGS.tipoCuentaLowercaseURL]: TipoCuentaService,
  // ENTIDADES
  [STRINGS.estacionesLowercase]: EstacionService,
  [STRINGS.cuentaLowercase]: CuentaService,
  // ALMACÉN
  [STRINGS.tarjeta_blancaLowercase]: TarjetaBlancaService,
  [STRINGS.tarjeta_producidaLowercase]: TarjetaProducidaService,
  [STRINGS.proveedorLowercase]: ProveedorService,
  [STRINGS.recepcion_de_tarjeta_blancaLowercase]: RecepcionTarjetaBlancaService,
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
