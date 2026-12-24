<template>
  <div class="">
    <q-dialog v-model="dialog" persistent :backdrop-filter="backdropFilter">
      <q-card class="my-dialog-card">
        <q-card-section class="row items-center text-white q-pb-none text-h6 first-color q-pa-md">
          <span class="icon-text q-mx-sm">
            <q-icon name="edit" />
          </span>
          <span class="icon-text"
            >{{ STRINGS.edit.toUpperCase() }} - {{ STRINGS.currency.toUpperCase() }}</span
          >
        </q-card-section>

        <q-card-section>
          <div class="row flex justify-between">
            <div class="col-7">
              <div class="q-px-sm">
                <q-input
                  v-model="TextNombre_moneda"
                  color="blue-8"
                  :rules="validaciones_generales.rulesOnlyText"
                  type="text"
                  :label="STRINGS.name"
                  @keyup="checkStatusInputs"
                />
              </div>
            </div>
            <div class="col-2">
              <div class="q-px-sm">
                <q-input
                  ref="textSiglas_monedas"
                  v-model="TextSiglas_moneda"
                  color="blue-8"
                  type="text"
                  :rules="validaciones_generales.rulesOnlyUppercase"
                  :label="STRINGS.acronym"
                  @keyup="checkStatusInputs"
                />
              </div>
            </div>

            <div class="col-3">
              <div class="q-px-sm">
                <q-input
                  v-model="TextTasaCambio_moneda"
                  color="blue-8"
                  :rules="validaciones_generales.rulesExchangeRate"
                  type="text"
                  :label="STRINGS.exchangeRate"
                  @keyup="checkStatusInputs"
                />
              </div>
            </div>
          </div>

          <div class="row flex justify-between q-mt-lg">
            <div class="col-6">
              <div class="q-px-sm">
                <q-select
                  v-model="Textnomenclador_moneda"
                  :options="options"
                  :rules="validaciones_generales.rulesNoEmpty"
                  color="blue-8"
                  :label="STRINGS.nomenclator"
                  @onchange="checkStatusInputs"
                  outlined
                >
                  <!-- Slot para agregar un botón al final del select -->
                  <template v-slot:append>
                    <q-btn flat dense icon="add" aria-label="Agregar ítem" @click="openModal" />
                  </template>
                </q-select>
              </div>
            </div>

            <div class="col-5 flex justify-between">
              <div class="q-pt-sm">
                <p>{{ STRINGS.baseCurrency }}:</p>
              </div>
              <div class="q-px-xs">
                <q-radio
                  v-model="TextmBase_moneda"
                  checked-icon="task_alt"
                  unchecked-icon="panorama_fish_eye"
                  @onchange="checkStatusInputs"
                  :val="STRINGS.yes"
                  :label="STRINGS.yes"
                />
                <q-radio
                  v-model="TextmBase_moneda"
                  ref="textmBase_moneda"
                  checked-icon="task_alt"
                  unchecked-icon="panorama_fish_eye"
                  @onchange="checkStatusInputs"
                  :val="STRINGS.no"
                  :label="STRINGS.no"
                />
              </div>
            </div>
          </div>

          <div class="row flex justify-between q-mt-md">
            <div class="col-12">
              <div class="q-px-sm">
                <q-input
                  v-model="TextIdCondor_moneda"
                  color="blue-8"
                  :rules="validaciones_generales.rulesCondorTextID"
                  type="text"
                  :label="STRINGS.condorId"
                  @keyup="checkStatusInputs"
                />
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
import { STRINGS } from 'src/utils/strings';
import { UI } from 'src/config/ui';
import { expRegulares } from 'src/utils/expresionesRegulares';
import validaciones_generales from 'src/utils/validacionesGenerales';
import { useNotify } from 'src/utils/notify/notify';
import { MonedaService } from 'src/services/manage/moneda.service';

/* =================================================== */
/*  ===== DECLARACIONES ===== */
/* =================================================== */
const { notify_success, notify_error, notify_warning } = useNotify();

const emit = defineEmits(['ActualizarTabla']);

const openModal = () => {
  notify_warning('Implementar');
};

/* función para verificar si un valor existe en la API */
const CheckCode = async () => {
  return await MonedaService.exists(
    STRINGS.acronym.toLocaleLowerCase(),
    String(TextSiglas_moneda.value),
  );
};

/* Comprueba que existan cambios y que el código key no sea repetido */
const CheckData = async () => {
  if (checkStatusInputs() != UI.disabledClass) {
    // Verificar si el código ya existe
    if (InputDifferent() && TextSiglas_moneda.value !== TextSiglas_moneda_copy.value) {
      if (await CheckCode()) {
        // Mostrar mensaje de error o alertar al usuario
        notify_error(STRINGS.duplicateAcronym);
        return textSiglas_monedas.value.focus();
      } else {
        SendData();
      }
    } else {
      SendData();
    }
  }
};

/*Funcion de procesado de Datos*/
const SendData = async () => {
  const newItem = {
    nombre: TextNombre_moneda.value.toUpperCase(),
    siglas: TextSiglas_moneda.value,
    nomenclador: Number(Textnomenclador_moneda.value),
    tasa: Number(TextTasaCambio_moneda.value),
    condor: TextIdCondor_moneda.value,
    moneda: TextmBase_moneda.value,
  };

  try {
    await MonedaService.update(_id.value, newItem);

    notify_success(`${STRINGS.currency} ${STRINGS.successEdit}`);
    emit('ActualizarTabla', true);
    Reset();
  } catch (error) {
    console.error(`Error al actualizar item ${STRINGS.currency}:`, error);
    notify_error(`${STRINGS.errorEdit} ${STRINGS.currency}`);
  }
};

/*Función que levanta el dialogo*/
const getUpDialogEdit = (row: any) => {
  backdropFilter.value = list;
  dialog.value = true;

  TextSiglas_moneda.value = row.siglas;
  TextNombre_moneda.value = row.nombre;
  TextTasaCambio_moneda.value = String(row.tasa);
  Textnomenclador_moneda.value = row.nomenclador;
  TextmBase_moneda.value = row.moneda;
  TextIdCondor_moneda.value = row.condor;

  TextSiglas_moneda_copy.value = row.siglas;
  TextNombre_moneda_copy.value = row.nombre;
  TextTasaCambio_moneda_copy.value = String(row.tasa);
  Textnomenclador_moneda_copy.value = row.nomenclador;
  TextmBase_moneda_copy.value = row.moneda;
  TextIdCondor_moneda_copy.value = row.condor;
  _id.value = row.id;
};

//Función para comprobar que los campos no estén vacíos
const InputEmpty = () => {
  if (
    TextNombre_moneda.value.trim() !== '' &&
    TextSiglas_moneda.value.trim() !== '' &&
    TextTasaCambio_moneda.value !== '' &&
    Textnomenclador_moneda.value !== '' &&
    TextmBase_moneda.value !== '' &&
    TextIdCondor_moneda.value.trim() !== ''
  )
    return true;
  else return false;
};

/* Función para evaluar que los campos hallan sido modificados */
const InputDifferent = () => {
  return !(
    TextNombre_moneda.value === TextNombre_moneda_copy.value &&
    TextSiglas_moneda.value === TextSiglas_moneda_copy.value &&
    TextTasaCambio_moneda.value === TextTasaCambio_moneda_copy.value &&
    Textnomenclador_moneda.value === Textnomenclador_moneda_copy.value &&
    TextmBase_moneda.value === TextmBase_moneda_copy.value &&
    TextIdCondor_moneda.value === TextIdCondor_moneda_copy.value
  );
};

//Función para comprobar que los campos sean válidos
const InputRegularExpressions = () => {
  if (
    expRegulares.onlyText.test(TextNombre_moneda.value) &&
    expRegulares.onlyUppercase.test(TextSiglas_moneda.value) &&
    expRegulares.condorTextID.test(TextIdCondor_moneda.value) &&
    expRegulares.exchangeRate.test(TextTasaCambio_moneda.value)
  )
    return true;
  else return false;
};

//Función para comprobar los campos y habilitar botón GUARDAR
const checkStatusInputs = () => {
  const isValid = InputEmpty() && InputRegularExpressions() && InputDifferent();
  disabledBtnSave.value = isValid ? '' : UI.disabledClass;
  return disabledBtnSave.value;
};

/*Función para limpiar los campos del dialogo luego del submit*/
const Reset = () => {
  dialog.value = false;
  TextSiglas_moneda.value = '';
  TextNombre_moneda.value = '';
  TextTasaCambio_moneda.value = '';
  Textnomenclador_moneda.value = '';
  TextmBase_moneda.value = '';
  TextIdCondor_moneda.value = '';
  disabledBtnSave.value = UI.disabledClass;
};

/* Variables del dialogo */
const dialog = ref(false);
const backdropFilter = ref<string | undefined>();
const list = UI.dialogBackdrop;

//Campos Originales
const TextSiglas_moneda = ref<any>('');
const TextNombre_moneda = ref<any>('');
const TextTasaCambio_moneda = ref<any>('');
const Textnomenclador_moneda = ref<any>('');
const TextmBase_moneda = ref<any>('');
const TextIdCondor_moneda = ref<any>('');
const _id = ref('');
const options = [1, 2, 3, 4];

//Campos Copias
const TextSiglas_moneda_copy = ref<any>('');
const TextNombre_moneda_copy = ref<any>('');
const TextTasaCambio_moneda_copy = ref<any>('');
const Textnomenclador_moneda_copy = ref<any>('');
const TextmBase_moneda_copy = ref<any>('');
const TextIdCondor_moneda_copy = ref<any>('');

/* Referencia del campo key */
const textSiglas_monedas = ref<any>(null);

/* Referencia del botón de enviar datos */
const disabledBtnSave = ref(UI.disabledClass);

/* ("observador") que permite reaccionar a cambios en datos específicos del/los componente/s */
watch(TextmBase_moneda, () => {
  checkStatusInputs();
});

watch(Textnomenclador_moneda, () => {
  checkStatusInputs();
});

/* Método para exponer funciones al componente Padre */
defineExpose({
  getUpDialogEdit,
});
</script>
