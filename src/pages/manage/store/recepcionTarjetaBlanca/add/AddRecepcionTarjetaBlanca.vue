<template>
  <div class="">
    <q-dialog v-model="dialog" persistent ref="refDialogoAdd" :backdrop-filter="backdropFilter">
      <q-card style="width: 1000px; max-width: 90vw">
        <q-card-section class="row items-center text-white q-pb-none text-h6 first-color q-pa-md">
          <span class="icon-text q-mx-sm">
            <q-icon :name="UtilsIcons(STRINGS.add)" />
          </span>
          <span class="icon-text">{{
            imports.JoinCamelCase(STRINGS.recepcion_de_tarjeta_blancaLowercase).toUpperCase()
          }}</span>
        </q-card-section>

        <q-card-section>
          <!-- FILA 1: Número, Fecha -->
          <div class="row q-col-gutter-md">
            <div class="col-6">
              <q-input
                v-model="TextNumero"
                ref="textNumero"
                color="blue-8"
                :rules="validaciones_generales.rulesFullTextAndNumber"
                type="text"
                :label="STRINGS.number"
                @keyup="checkStatusInputs"
              />
            </div>
            <div class="col-6">
              <q-input
                v-model="TextFecha"
                color="blue-8"
                type="date"
                :label="STRINGS.date"
                :rules="[(val) => !!val || 'Campo requerido']"
                @update:model-value="checkStatusInputs"
              />
            </div>
          </div>

          <!-- FILA 2: Producto (Tarjeta Blanca), Proveedor -->
          <div class="row q-col-gutter-md q-mt-xs">
            <div class="col-6">
              <q-select
                v-model="SelectProducto"
                :options="optionsProductos"
                option-label="label"
                option-value="value"
                color="blue-8"
                :label="STRINGS.product"
                emit-value
                map-options
                use-input
                input-debounce="200"
                @filter="filterProductos"
                :rules="[(val) => !!val || 'Campo requerido']"
                @update:model-value="checkStatusInputs"
              >
                <template v-slot:no-option>
                  <q-item
                    ><q-item-section class="text-grey">No hay resultados</q-item-section></q-item
                  >
                </template>
              </q-select>
            </div>
            <div class="col-6">
              <q-select
                v-model="SelectProveedor"
                :options="optionsProveedores"
                option-label="label"
                option-value="value"
                color="blue-8"
                :label="STRINGS.supplier"
                emit-value
                map-options
                use-input
                input-debounce="200"
                @filter="filterProveedores"
                :rules="[(val) => !!val || 'Campo requerido']"
                @update:model-value="checkStatusInputs"
              >
                <template v-slot:no-option>
                  <q-item
                    ><q-item-section class="text-grey">No hay resultados</q-item-section></q-item
                  >
                </template>
              </q-select>
            </div>
          </div>

          <!-- FILA 3: Cantidad, Existencias, No. Factura -->
          <div class="row q-col-gutter-md q-mt-xs">
            <div class="col-4">
              <q-input
                v-model="TextCantidad"
                color="blue-8"
                :rules="validaciones_generales.rulesOnlyNumbers"
                type="number"
                :label="STRINGS.amount"
                @keyup="checkStatusInputs"
              />
            </div>
            <div class="col-4">
              <q-input
                v-model="TextExistencias"
                color="blue-8"
                :rules="validaciones_generales.rulesOnlyNumbers"
                type="number"
                :label="STRINGS.inventory"
                @keyup="checkStatusInputs"
              />
            </div>
            <div class="col-4">
              <q-input
                v-model="TextNoFactura"
                color="blue-8"
                type="text"
                :label="STRINGS.NumFactura_RecTarjetaProducida"
                @keyup="checkStatusInputs"
              />
            </div>
          </div>

          <!-- FILA 4: Cheque (Moneda + Monto) -->
          <div class="row q-col-gutter-md q-mt-xs">
            <div class="col-6">
              <q-select
                v-model="SelectMonedaCheque"
                :options="optionsCoins"
                option-label="label"
                option-value="value"
                color="blue-8"
                :label="`${STRINGS.currency} (${STRINGS.check})`"
                emit-value
                map-options
                clearable
                @update:model-value="checkStatusInputs"
              />
            </div>
            <div class="col-6">
              <q-input
                v-model="TextCheque"
                color="blue-8"
                :rules="validaciones_generales.rulesExchangeRate"
                type="number"
                :label="STRINGS.check"
                :disable="!SelectMonedaCheque"
                @keyup="checkStatusInputs"
              />
            </div>
          </div>

          <!-- FILA 5: Costos (Moneda + Monto) -->
          <div class="row q-col-gutter-md q-mt-xs">
            <div class="col-6">
              <q-select
                v-model="SelectMonedaCosto"
                :options="optionsCoins"
                option-label="label"
                option-value="value"
                color="blue-8"
                :label="`${STRINGS.currency} (${STRINGS.cost})`"
                emit-value
                map-options
                clearable
                @update:model-value="checkStatusInputs"
              />
            </div>
            <div class="col-6">
              <q-input
                v-model="TextCostos"
                color="blue-8"
                :rules="validaciones_generales.rulesExchangeRate"
                type="number"
                :label="STRINGS.cost"
                :disable="!SelectMonedaCosto"
                @keyup="checkStatusInputs"
              />
            </div>
          </div>

          <!-- FILA 6: Registrado -->
          <div class="row q-mt-xs">
            <div class="col-12">
              <q-input
                v-model="TextRegistrado"
                color="blue-8"
                type="text"
                :label="STRINGS.nameOfRegister"
                @keyup="checkStatusInputs"
              />
            </div>
          </div>
        </q-card-section>

        <q-card-section>
          <div class="flex justify-between">
            <div class="">
              <q-btn
                icon="check"
                :class="disabledBtnSave"
                @click="SendData()"
                :label="STRINGS.save"
                color="blue-8"
              />
            </div>
            <div class="">
              <q-btn
                flat
                icon="close"
                :label="STRINGS.close"
                v-on:click="Reset"
                color="dark"
                v-close-popup
              />
            </div>
          </div>
        </q-card-section>
      </q-card>
    </q-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, onBeforeMount } from 'vue';
import { STRINGS } from 'utils/string.js';
import validaciones_generales from 'src/utils/validacionesGenerales';
import { expRegulares } from 'src/utils/expresionesRegulares';
import imports from 'src/utils/imports';
import { useNotify } from 'src/utils/notify/notify.js';
import { UtilsIcons } from 'src/utils/utilsIcons';
import { CatalogoService } from 'src/services/nomenclador/catalogo.service';
import { TarjetaBlancaService } from 'src/services/manage/tarjetaBlanca.service';
import { ProveedorService } from 'src/services/manage/proveedor.service';
import { RecepcionTarjetaBlancaService } from 'src/services/manage/recepcionTarjetaBlanca.service';
import type { RecepcionTarjetaBlancaPayload } from 'src/types/recepcionTarjetaBlanca';

/* =================================================== */
/*  ===== DECLARACIONES ===== */
/* =================================================== */
const { notify_success, notify_error } = useNotify();

const emit = defineEmits(['ActualizarTabla']);

interface SelectOption {
  label: string;
  value: string;
}

// Ref dialogo
const dialog = ref(false);
const list = STRINGS.OpacityDialog;
const refDialogoAdd = ref<any>(null);
const backdropFilter = ref<string | null>(null);

// Ref Variables
const TextNumero = ref('');
const TextFecha = ref('');
const SelectProducto = ref<string | null>(null);
const SelectProveedor = ref<string | null>(null);
const TextCantidad = ref('');
const TextExistencias = ref('');
const TextNoFactura = ref('');
const SelectMonedaCheque = ref<string | null>(null);
const TextCheque = ref('');
const SelectMonedaCosto = ref<string | null>(null);
const TextCostos = ref('');
const TextRegistrado = ref('');

const textNumero = ref<any>(null);

// Refs para selects dinámicos
const optionsCoins = ref<SelectOption[]>([]);
const optionsProductos = ref<SelectOption[]>([]);
const optionsProveedores = ref<SelectOption[]>([]);
const allProductos = ref<SelectOption[]>([]);
const allProveedores = ref<SelectOption[]>([]);

// Ref BtnSave
const disabledBtnSave = ref(STRINGS.desabilitar);

/* =================================================== */
/*  ===== CARGA DE DATOS ===== */
/* =================================================== */

const LoadCoins = async () => {
  try {
    const monedas = await CatalogoService.getMonedas();
    optionsCoins.value = monedas.map((moneda) => ({
      label: moneda.siglas,
      value: moneda.id ?? moneda._id ?? '',
    }));
  } catch (e) {
    console.error('Error cargando monedas:', e);
    optionsCoins.value = [];
  }
};

const LoadProductos = async () => {
  try {
    const { items } = await TarjetaBlancaService.list({ page: 1, limit: 100000 });
    allProductos.value = items.map((p) => ({
      label: `${p.codigo} - ${p.descripcion ?? ''}`,
      value: p.id,
    }));
    optionsProductos.value = [...allProductos.value];
  } catch (e) {
    console.error('Error cargando productos:', e);
  }
};

const LoadProveedores = async () => {
  try {
    const { items } = await ProveedorService.list({ page: 1, limit: 100000 });
    allProveedores.value = items.map((p) => ({
      label: `${p.codigo} - ${p.nombre}`,
      value: p.id,
    }));
    optionsProveedores.value = [...allProveedores.value];
  } catch (e) {
    console.error('Error cargando proveedores:', e);
  }
};

const filterProductos = (val: string, update: (callback: () => void) => void) => {
  update(() => {
    const needle = val.toLowerCase();
    optionsProductos.value = allProductos.value.filter(
      (v) => v.label.toLowerCase().indexOf(needle) > -1,
    );
  });
};

const filterProveedores = (val: string, update: (callback: () => void) => void) => {
  update(() => {
    const needle = val.toLowerCase();
    optionsProveedores.value = allProveedores.value.filter(
      (v) => v.label.toLowerCase().indexOf(needle) > -1,
    );
  });
};

/* =================================================== */
/*  ===== FUNCIONES DEL FORMULARIO ===== */
/* =================================================== */

const CheckNumero = async () => {
  return await RecepcionTarjetaBlancaService.existsByNumero(TextNumero.value.trim());
};

const SendData = async () => {
  if (checkStatusInputs() != STRINGS.desabilitar) {
    if (await CheckNumero()) {
      notify_error(STRINGS.codigoRepetido);
      textNumero.value?.focus();
      return;
    }

    if (!SelectProducto.value || !SelectProveedor.value) return;

    const newItem: RecepcionTarjetaBlancaPayload = {
      numero: TextNumero.value.trim(),
      fecha: TextFecha.value,
      producto_id: SelectProducto.value,
      cantidad: parseInt(TextCantidad.value) || 0,
      proveedor_id: SelectProveedor.value,
      existencias: parseInt(TextExistencias.value) || 0,
      no_factura: TextNoFactura.value.trim() || null,
      moneda_cheque_id: SelectMonedaCheque.value || null,
      cheque: SelectMonedaCheque.value ? parseFloat(TextCheque.value) || null : null,
      moneda_costo_id: SelectMonedaCosto.value || null,
      costos: SelectMonedaCosto.value ? parseFloat(TextCostos.value) || null : null,
      registrado: TextRegistrado.value.trim() || null,
    };

    try {
      await RecepcionTarjetaBlancaService.create(newItem);

      notify_success(`${STRINGS.name_recepcion_de_tarjeta_blanca} ${STRINGS.successAdd}`);
      emit('ActualizarTabla', true);
      Reset();
    } catch (error) {
      console.error(`Error al crear ${STRINGS.name_recepcion_de_tarjeta_blanca}:`, error);
      notify_error(`${STRINGS.errorAdd} ${STRINGS.name_recepcion_de_tarjeta_blanca}`);
    }
  }
};

const getUpDialogAdd = () => {
  backdropFilter.value = list;
  dialog.value = true;
};

const Reset = () => {
  dialog.value = false;
  TextNumero.value = '';
  TextFecha.value = '';
  SelectProducto.value = null;
  SelectProveedor.value = null;
  TextCantidad.value = '';
  TextExistencias.value = '';
  TextNoFactura.value = '';
  SelectMonedaCheque.value = null;
  TextCheque.value = '';
  SelectMonedaCosto.value = null;
  TextCostos.value = '';
  TextRegistrado.value = '';
  disabledBtnSave.value = STRINGS.desabilitar;
};

const InputEmpty = () => {
  return (
    TextNumero.value.trim() !== '' &&
    TextFecha.value !== '' &&
    SelectProducto.value !== null &&
    TextCantidad.value.toString().trim() !== '' &&
    SelectProveedor.value !== null
  );
};

const InputRegularExpressions = () => {
  return expRegulares.TextAndNumber.test(TextNumero.value);
};

const checkStatusInputs = () => {
  const isValid = InputEmpty() && InputRegularExpressions();
  disabledBtnSave.value = isValid ? '' : STRINGS.desabilitar;
  return disabledBtnSave.value;
};

/* =================================================== */
/*  ===== CICLO DE VIDA ===== */
/* =================================================== */

onBeforeMount(async () => {
  await Promise.all([LoadCoins(), LoadProductos(), LoadProveedores()]);
});

defineExpose({
  getUpDialogAdd,
});
</script>

<style scoped>
.border-box-radio {
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  padding: 4px;
}
</style>
