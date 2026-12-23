<template>
  <div class="">
    <q-dialog v-model="dialog" persistent ref="refDialogoEdit" :backdrop-filter="backdropFilter">
      <q-card style="width: 1100px; max-width: 90vw">
        <q-card-section class="row items-center text-white q-pb-none text-h6 first-color q-pa-md">
          <span class="icon-text q-mx-sm">
            <q-icon name="edit" />
          </span>
          <span class="icon-text">{{
            imports.JoinCamelCase(STRINGS.tarjeta_producidaLowercase).toUpperCase()
          }}</span>
        </q-card-section>

        <q-card-section>
          <!-- FILA 1: Código, Modelo, Categoría -->
          <div class="row q-col-gutter-md">
            <div class="col-4">
              <q-input
                v-model="TextCodigo_TP"
                ref="textCodigo_TP"
                color="blue-8"
                :rules="validaciones_generales.rulesFullTextAndNumber"
                type="text"
                :label="STRINGS.code"
                @update:model-value="onCodigoInput"
                @keyup="checkStatusInputs"
              />
            </div>

            <div class="col-4">
              <q-select
                v-model="SelectModelo_TP"
                :options="opcionesModelo"
                color="blue-8"
                :label="STRINGS.modelo"
                emit-value
                map-options
                :rules="[(val) => !!val || 'Campo requerido']"
                @update:model-value="checkStatusInputs"
              />
            </div>

            <div class="col-4">
              <q-select
                v-model="SelectCategoria_TP"
                :options="opcionesCategoria"
                color="blue-8"
                :label="STRINGS.categoria"
                emit-value
                map-options
                :rules="[(val) => !!val || 'Campo requerido']"
                @update:model-value="checkStatusInputs"
              />
            </div>
          </div>

          <!-- FILA 2: Balance, Precio Venta, Moneda -->
          <div class="row q-col-gutter-md q-mt-xs">
            <div class="col-4">
              <q-input
                v-model="TextBalance_TP"
                color="blue-8"
                :rules="validaciones_generales.rulesExchangeRate"
                type="text"
                :label="STRINGS.balance"
                @keyup="checkStatusInputs"
              />
            </div>

            <div class="col-4">
              <q-input
                v-model="TextPrecioVenta_TP"
                color="blue-8"
                :rules="validaciones_generales.rulesExchangeRate"
                type="text"
                :label="STRINGS.precio_venta"
                @keyup="checkStatusInputs"
              />
            </div>

            <div class="col-4">
              <q-select
                v-model="SelectMoneda_TP"
                :options="optionsCoins"
                color="blue-8"
                :label="STRINGS.moneda"
                emit-value
                map-options
                :rules="[(val) => !!val || 'Campo requerido']"
                @update:model-value="checkStatusInputs"
              />
            </div>
          </div>

          <!-- FILA 3: Descripción -->
          <div class="row q-mt-md">
            <div class="col-12">
              <p>{{ STRINGS.descripcion_tarjetaProducida }}:</p>
              <div class="bg-grey-4">
                <q-input
                  v-model="TextDescripcion_TP"
                  @keyup="checkStatusInputs"
                  class="q-pa-md"
                  color="blue-8"
                  autogrow
                />
              </div>
            </div>
          </div>

          <!-- FILA 4: Anverso, Fichero Chip, BIN -->
          <div class="row q-col-gutter-md q-mt-md">
            <div class="col-4">
              <q-input
                v-model="TextAnverso_TP"
                color="blue-8"
                type="text"
                :label="STRINGS.anverso"
                hint="Ruta de la imagen (opcional)"
                @keyup="checkStatusInputs"
              />
            </div>

            <div class="col-4">
              <q-input
                v-model="TextFicheroChip_TP"
                color="blue-8"
                type="text"
                :label="STRINGS.fichero_chip"
                hint="Ruta del fichero chip (opcional)"
                @keyup="checkStatusInputs"
              />
            </div>

            <div class="col-4">
              <q-select
                v-model="TextBIN_TP"
                :options="opcionesBin"
                color="blue-8"
                :label="STRINGS.bin_tarjetaProducida"
                emit-value
                map-options
                :rules="validaciones_generales.rulesNoEmpty"
                @update:model-value="checkStatusInputs"
              />
            </div>
          </div>

          <!-- FILA 5: Checkboxes -->
          <div class="row q-mt-md">
            <div class="col-12">
              <p class="text-subtitle2 q-mb-sm">Opciones de la tarjeta:</p>
              <div class="row q-col-gutter-md">
                <div class="col-3">
                  <q-checkbox
                    v-model="CheckExpira_TP"
                    label="Expira"
                    color="green-5"
                    keep-color
                    @update:model-value="checkStatusInputs"
                  />
                </div>
                <div class="col-3">
                  <q-checkbox
                    v-model="CheckMostrarMoneda_TP"
                    label="Mostrar Moneda"
                    color="green-5"
                    keep-color
                    @update:model-value="checkStatusInputs"
                  />
                </div>
                <div class="col-3">
                  <q-checkbox
                    v-model="CheckImporte_TP"
                    label="Importe"
                    color="green-5"
                    keep-color
                    @update:model-value="checkStatusInputs"
                  />
                </div>
                <div class="col-3">
                  <q-checkbox
                    v-model="CheckSam_TP"
                    label="SAM"
                    color="green-5"
                    keep-color
                    @update:model-value="checkStatusInputs"
                  />
                </div>
              </div>
            </div>
          </div>
        </q-card-section>

        <q-card-section>
          <div class="flex justify-between">
            <div class="">
              <q-btn
                icon="check"
                :class="disabledBtnSave"
                @click="CheckData()"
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
import { ref, watch } from 'vue';
import { STRINGS } from 'utils/string.js';
import { expRegulares } from 'src/utils/expresionesRegulares';
import validaciones_generales from 'src/utils/validacionesGenerales';
import imports from 'src/utils/imports';
import { useNotify } from 'src/utils/notify/notify.js';
import { CatalogoService } from 'src/services/nomenclador/catalogo.service';
import { TarjetaProducidaService } from 'src/services/manage/tarjetaProducida.service';
import type {
  CategoriaTarjeta,
  ModeloTarjeta,
  TarjetaProducida,
  TarjetaProducidaPayload,
} from 'src/types/tarjetaProducida';

/* =================================================== */
/*  ===== DECLARACIONES ===== */
/* =================================================== */
const { notify_success, notify_error } = useNotify();

const emit = defineEmits(['ActualizarTabla']);

interface SelectOption {
  label: string;
  value: string;
}

/* =================================================== */
/*  ===== FUNCIONES DE MONEDAS ===== */
/* =================================================== */

/**
 * Carga las monedas disponibles desde el API
 */
const LoadCoins = async () => {
  try {
    const monedas = await CatalogoService.getMonedas();
    optionsCoins.value = monedas.map((moneda) => ({
      label: moneda.siglas,
      value: moneda.id ?? moneda._id ?? '',
    }));
  } catch (error) {
    console.error('Error al cargar monedas:', error);
    optionsCoins.value = [];
  }
};

/* =================================================== */
/*  ===== FUNCIONES DEL FORMULARIO ===== */
/* =================================================== */

const onCodigoInput = (value: string | number | null) => {
  TextCodigo_TP.value = String(value ?? '').toUpperCase();
};

/* función para verificar si un valor existe en la API */
const CheckCode = async () => {
  return await TarjetaProducidaService.existsByCodigo(TextCodigo_TP.value);
};

/* Comprueba que existan cambios y que el código key no sea repetido */
const CheckData = async () => {
  if (checkStatusInputs() != STRINGS.desabilitar) {
    if (InputDifferent() && TextCodigo_TP.value !== TextCodigo_TP_copy.value) {
      if (await CheckCode()) {
        notify_error(STRINGS.codigoRepetido);
        return textCodigo_TP.value?.focus();
      } else {
        SendData();
      }
    } else {
      SendData();
    }
  }
};

/**
 * Función de procesado de Datos - Envía al backend
 */
const SendData = async () => {
  if (!SelectModelo_TP.value || !SelectCategoria_TP.value || !SelectMoneda_TP.value) return;

  const updateItem: TarjetaProducidaPayload = {
    codigo: TextCodigo_TP.value,
    descripcion: TextDescripcion_TP.value,
    modelo: SelectModelo_TP.value,
    categoria: SelectCategoria_TP.value,
    balance: parseFloat(TextBalance_TP.value) || 0,
    precio_venta: parseFloat(TextPrecioVenta_TP.value) || 0,
    moneda_id: SelectMoneda_TP.value,
    anverso: TextAnverso_TP.value || null,
    fichero_chip: TextFicheroChip_TP.value || null,
    bin: TextBIN_TP.value || null,
    expira: CheckExpira_TP.value || false,
    mostrar_moneda: CheckMostrarMoneda_TP.value || false,
    importe: CheckImporte_TP.value || false,
    sam: CheckSam_TP.value || false,
  };

  try {
    await TarjetaProducidaService.update(_id.value, updateItem);

    notify_success(`${STRINGS.name_tarjeta_producida} ${STRINGS.successEdit}`);
    emit('ActualizarTabla', true);
    Reset();
  } catch (error) {
    console.error(`Error al actualizar ${STRINGS.name_tarjeta_producida}:`, error);
    notify_error(`${STRINGS.errorEdit} ${STRINGS.name_tarjeta_producida}`);
  }
};

/**
 * Función que levanta el dialogo y precarga los datos
 */
const getUpDialogEdit = async (row: TarjetaProducida) => {
  backdropFilter.value = list;
  dialog.value = true;

  // Cargar monedas primero
  await LoadCoins();

  // Precargar campos
  TextCodigo_TP.value = row.codigo;
  TextDescripcion_TP.value = row.descripcion || '';
  SelectModelo_TP.value = row.modelo;
  SelectCategoria_TP.value = row.categoria;
  TextBalance_TP.value = row.balance != null ? String(row.balance) : '';
  TextPrecioVenta_TP.value = row.precio_venta != null ? String(row.precio_venta) : '';
  SelectMoneda_TP.value = row.moneda_id || row.moneda?.id || row.moneda?._id || null;
  TextAnverso_TP.value = row.anverso || '';
  TextFicheroChip_TP.value = row.fichero_chip || '';
  TextBIN_TP.value = row.bin || '';
  CheckExpira_TP.value = row.expira || false;
  CheckMostrarMoneda_TP.value = row.mostrar_moneda || false;
  CheckImporte_TP.value = row.importe || false;
  CheckSam_TP.value = row.sam || false;
  _id.value = row.id;

  /* Asignación de copias para comparar cambios */
  TextCodigo_TP_copy.value = TextCodigo_TP.value;
  TextDescripcion_TP_copy.value = TextDescripcion_TP.value;
  SelectModelo_TP_copy.value = SelectModelo_TP.value;
  SelectCategoria_TP_copy.value = SelectCategoria_TP.value;
  TextBalance_TP_copy.value = TextBalance_TP.value;
  TextPrecioVenta_TP_copy.value = TextPrecioVenta_TP.value;
  SelectMoneda_TP_copy.value = SelectMoneda_TP.value;
  TextAnverso_TP_copy.value = TextAnverso_TP.value;
  TextFicheroChip_TP_copy.value = TextFicheroChip_TP.value;
  TextBIN_TP_copy.value = TextBIN_TP.value;
  CheckExpira_TP_copy.value = CheckExpira_TP.value;
  CheckMostrarMoneda_TP_copy.value = CheckMostrarMoneda_TP.value;
  CheckImporte_TP_copy.value = CheckImporte_TP.value;
  CheckSam_TP_copy.value = CheckSam_TP.value;
};

/**
 * Función para limpiar los campos del dialogo luego del submit
 */
const Reset = () => {
  dialog.value = false;
  TextCodigo_TP.value = '';
  TextDescripcion_TP.value = '';
  SelectModelo_TP.value = null;
  SelectCategoria_TP.value = null;
  TextBalance_TP.value = '';
  TextPrecioVenta_TP.value = '';
  SelectMoneda_TP.value = null;
  TextAnverso_TP.value = '';
  TextFicheroChip_TP.value = '';
  TextBIN_TP.value = '';
  CheckExpira_TP.value = false;
  CheckMostrarMoneda_TP.value = false;
  CheckImporte_TP.value = false;
  CheckSam_TP.value = false;
  disabledBtnSave.value = STRINGS.desabilitar;
};

/**
 * Función para comprobar que los campos no estén vacíos
 */
const InputEmpty = () => {
  if (
    TextCodigo_TP.value.trim() !== '' &&
    TextDescripcion_TP.value.trim() !== '' &&
    SelectModelo_TP.value !== null &&
    SelectCategoria_TP.value !== null &&
    TextBalance_TP.value.trim() !== '' &&
    TextPrecioVenta_TP.value.trim() !== '' &&
    SelectMoneda_TP.value !== null
  )
    return true;
  else return false;
};

/* Función para evaluar que los campos hayan sido modificados */
const InputDifferent = () => {
  return !(
    TextCodigo_TP.value === TextCodigo_TP_copy.value &&
    TextDescripcion_TP.value === TextDescripcion_TP_copy.value &&
    SelectModelo_TP.value === SelectModelo_TP_copy.value &&
    SelectCategoria_TP.value === SelectCategoria_TP_copy.value &&
    TextBalance_TP.value === TextBalance_TP_copy.value &&
    TextPrecioVenta_TP.value === TextPrecioVenta_TP_copy.value &&
    SelectMoneda_TP.value === SelectMoneda_TP_copy.value &&
    TextAnverso_TP.value === TextAnverso_TP_copy.value &&
    TextFicheroChip_TP.value === TextFicheroChip_TP_copy.value &&
    TextBIN_TP.value === TextBIN_TP_copy.value &&
    CheckExpira_TP.value === CheckExpira_TP_copy.value &&
    CheckMostrarMoneda_TP.value === CheckMostrarMoneda_TP_copy.value &&
    CheckImporte_TP.value === CheckImporte_TP_copy.value &&
    CheckSam_TP.value === CheckSam_TP_copy.value
  );
};

/**
 * Función para comprobar que los campos sean válidos
 */
const InputRegularExpressions = () => {
  if (
    expRegulares.TextAndNumber.test(TextCodigo_TP.value) &&
    expRegulares.exchangeRate.test(TextBalance_TP.value.trim()) &&
    expRegulares.exchangeRate.test(TextPrecioVenta_TP.value.trim())
  )
    return true;
  else return false;
};

/**
 * Función para comprobar los campos y habilitar botón GUARDAR
 */
const checkStatusInputs = () => {
  const isValid = InputEmpty() && InputRegularExpressions() && InputDifferent();
  disabledBtnSave.value = isValid ? '' : STRINGS.desabilitar;
  return disabledBtnSave.value;
};

/* =================================================== */
/*  ===== REFERENCIAS  ===== */
/* =================================================== */

// Ref dialogo
const dialog = ref(false);
const list = STRINGS.OpacityDialog;
const refDialogoEdit = ref<any>(null);
const backdropFilter = ref<string | null>(null);

// Ref Variables
const TextCodigo_TP = ref('');
const TextDescripcion_TP = ref('');
const SelectModelo_TP = ref<ModeloTarjeta | null>(null);
const SelectCategoria_TP = ref<CategoriaTarjeta | null>(null);
const TextBalance_TP = ref('');
const TextPrecioVenta_TP = ref('');
const SelectMoneda_TP = ref<string | null>(null);
const TextAnverso_TP = ref('');
const TextFicheroChip_TP = ref('');
const TextBIN_TP = ref<string | null>(null);
const CheckExpira_TP = ref(false);
const CheckMostrarMoneda_TP = ref(false);
const CheckImporte_TP = ref(false);
const CheckSam_TP = ref(false);
const _id = ref('');

/* REFERENCIAS COPIAS */
const TextCodigo_TP_copy = ref('');
const TextDescripcion_TP_copy = ref('');
const SelectModelo_TP_copy = ref<ModeloTarjeta | null>(null);
const SelectCategoria_TP_copy = ref<CategoriaTarjeta | null>(null);
const TextBalance_TP_copy = ref('');
const TextPrecioVenta_TP_copy = ref('');
const SelectMoneda_TP_copy = ref<string | null>(null);
const TextAnverso_TP_copy = ref('');
const TextFicheroChip_TP_copy = ref('');
const TextBIN_TP_copy = ref<string | null>(null);
const CheckExpira_TP_copy = ref(false);
const CheckMostrarMoneda_TP_copy = ref(false);
const CheckImporte_TP_copy = ref(false);
const CheckSam_TP_copy = ref(false);

/* REFERENCIAS de campo */
const textCodigo_TP = ref<any>(null);

// Refs para manejo de monedas
const optionsCoins = ref<SelectOption[]>([]);

// Opciones de los enums
const opcionesModelo: { label: string; value: ModeloTarjeta }[] = [
  { label: 'Cliente', value: 'CLIENTE' },
  { label: 'Llave', value: 'LLAVE' },
  { label: 'Operador', value: 'OPERADOR' },
];

const opcionesCategoria: { label: string; value: CategoriaTarjeta }[] = [
  { label: 'Tarjeta de Cliente Abonado', value: 'ABONADO' },
  { label: 'Tarjeta de Cliente Abonado Local', value: 'ABONADO_LOCAL' },
  { label: 'Tarjeta Cliente Exento', value: 'EXENTO' },
];

const opcionesBin: SelectOption[] = [
  { label: 'Opción 1', value: 'Op1' },
  { label: 'Opción 2', value: 'Op2' },
  { label: 'Opción 3', value: 'Op3' },
];

// Ref BtnSave
const disabledBtnSave = ref(STRINGS.desabilitar);

/* =================================================== */
/*  ===== CICLO DE VIDA ===== */
/* =================================================== */

watch(CheckSam_TP, () => {
  checkStatusInputs();
});

defineExpose({
  getUpDialogEdit,
});
</script>

<style scoped>
.border-box-radio {
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  padding: 4px;
}
</style>
