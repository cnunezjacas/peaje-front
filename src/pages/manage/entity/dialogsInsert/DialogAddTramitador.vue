<template>
  <div class="">
    <q-dialog
      v-model="dialog"
      persistent
      ref="refDialogoAdd"
      :backdrop-filter="backdropFilter"
      content-class="dialog-xl"
      :style="{ '--q-dialog-max-width': '800px' }"
    >
      <q-card class="my-dialog-card">
        <q-card-section class="row items-center text-white q-pb-none text-h6 first-color q-pa-md">
          <span class="icon-text q-mx-sm">
            <q-icon name="note_add" />
          </span>
          <span class="icon-text"
            >{{ STRINGS.add.toUpperCase() }} {{ STRINGS.processorKey.toUpperCase() }}</span
          >
        </q-card-section>

        <q-card-section>
          <!-- codigo,categoria y nombre -->
          <div class="row flex justify-between q-mb-md">
            <div class="col-8">
              <q-input
                v-model="TextNombre_tramitador"
                color="blue-8"
                type="text"
                :rules="validacionesGenerales.rulesOnlyText"
                lazy-rules
                :label="STRINGS.processorFullName"
                @keyup="checkStatusInputs"
              />
            </div>

            <div class="col-3">
              <q-input
                v-model="TextID_tramitador"
                color="blue-8"
                type="text"
                maxlength="11"
                :rules="validacionesGenerales.rulesOnlyNumbers"
                :label="STRINGS.id"
                lazy-rules
                @keyup="checkStatusInputs"
              />
            </div>
          </div>

          <!-- siglas,estación y Organismo -->

          <div class="text-start q-mt-md">
            <p>{{ STRINGS.operatorStatus.toUpperCase() }}:</p>
          </div>

          <div class="row flex justify-between q-mb-xl">
            <div class="col-3 row border-box-radio">
              <div class="col-12 text-start">
                <q-radio
                  v-model="TextEstado_tramitador"
                  checked-icon="task_alt"
                  unchecked-icon="panorama_fish_eye"
                  :val="STRINGS.active"
                  :label="STRINGS.active"
                  @change="checkStatusInputs"
                />
              </div>
              <div class="col-12 text-start">
                <q-radio
                  v-model="TextEstado_tramitador"
                  checked-icon="task_alt"
                  unchecked-icon="panorama_fish_eye"
                  :val="STRINGS.inactive"
                  :label="STRINGS.inactive"
                  @change="checkStatusInputs"
                />
              </div>
            </div>

            <div class="col-5">
              <q-input
                v-model="TextCorreo_tramitador"
                color="blue-8"
                type="email"
                :rules="validacionesGenerales.rulesEmail"
                :label="STRINGS.email"
                @keyup="checkStatusInputs"
              />
            </div>

            <div class="col-3">
              <q-select
                v-model="TextCliente_tramitador"
                color="blue-8"
                :options="options"
                disable
                :rules="validacionesGenerales.rulesNoEmpty"
                lazy-rules
                :label="STRINGS.client"
                @keyup="checkStatusInputs"
              />
            </div>
          </div>
        </q-card-section>

        <q-card-section>
          <div class="flex justify-start">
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
import { ref, onBeforeMount, watch } from 'vue';
import { STRINGS } from 'src/utils/strings';
import { UI } from 'src/config/ui';
//import api from 'src/axios.js'
//import CheckBankAccount from 'utils/utilsAxios/entity/CheckBankAccount.js'
import { expRegulares } from 'src/utils/expresionesRegulares';
import validacionesGenerales from 'utils/validacionesGenerales';
import { CatalogoService } from 'src/services/nomenclador/catalogo.service';
import { useNotify } from 'src/utils/notify/notify';

/* =================================================== */
/*  ===== DECLARACIONES REF ===== */
/* =================================================== */
const { notify_success /*, notify_warning, notify_error*/ } = useNotify();

const options = ref<Array<string | { label: string; value: string }>>([]);
const optionsOrganismo = ref<{ label: string; value: string }[]>([]);
const optionsProvincia = ref<{ label: string; value: string }[]>([]);

const loadOrganismo = async () => {
  try {
    const organismos = await CatalogoService.getOrganismos();
    optionsOrganismo.value = organismos.map((organismo) => ({
      label: organismo.siglas,
      value: organismo.id ?? organismo._id ?? '',
    }));
  } catch (error) {
    console.error('Error al cargar organismos:', error);
    optionsOrganismo.value = [];
  }
};

const loadProvincias = async () => {
  try {
    const provincias = await CatalogoService.getProvincias();
    optionsProvincia.value = provincias.map((provincia) => ({
      label: provincia.nombre,
      value: provincia.id ?? provincia._id ?? '',
    }));
  } catch (error) {
    console.error('Error al cargar provincias:', error);
    optionsProvincia.value = [];
  }
};

onBeforeMount(() => {
  loadOrganismo();
  loadProvincias();
});

options.value = ['Empresa', 'Persona'];

//const emit = defineEmits(['ActualizarTabla'])

/*Funcion de procesado de Datos*/
const SendData = async () => {
  //TODO: Send Add
  if (disabledBtnSave.value !== UI.disabledClass) {
    notify_success('Correcto!');
    Reset();
  }
};

/*Función que levanta el dialogo*/
const getUpDialogAdd = () => {
  backdropFilter.value = list;
  dialog.value = true;
};

/*Función para limpiar los campos del dialogo luego del submit*/
const Reset = () => {
  dialog.value = false;
  TextNombre_tramitador.value = '';
  TextID_tramitador.value = '';
  TextCorreo_tramitador.value = '';
  TextEstado_tramitador.value = '';
  TextCliente_tramitador.value = '';
};

/* Función que comprueba que no existan campos requeridos vacios */
const InputEmpty = () => {
  if (
    TextID_tramitador.value.trim() !== '' &&
    TextNombre_tramitador.value.trim() !== '' &&
    TextCorreo_tramitador.value !== '' &&
    TextEstado_tramitador.value !== ''
    /*  TextCliente_tramitador.value !== '' && */
  )
    return true;
  else return false;
};

/* Función que comprueba que no existan campos con datos no válidos ni erroneos */
const InputRegularExpressions = () => {
  if (
    expRegulares.onlyText.test(TextNombre_tramitador.value) &&
    expRegulares.onlyNumber.test(TextID_tramitador.value) &&
    expRegulares.email.test(TextCorreo_tramitador.value)
  )
    return true;
  else return false;
};

/* Función para realizar las validaciones pertinentes para desbloquear el btn GUARDAR */
const checkStatusInputs = () => {
  const isValid = InputEmpty() && InputRegularExpressions();
  disabledBtnSave.value = isValid ? '' : UI.disabledClass;
  return disabledBtnSave.value;
};

//Variables Cliente
const TextID_tramitador = ref('');
const TextNombre_tramitador = ref('');
const TextCorreo_tramitador = ref('');
const TextEstado_tramitador = ref('');
const TextCliente_tramitador = ref<any>('');

//REF Btn Send
const disabledBtnSave = ref(UI.disabledClass);

//Ref Dialog
const dialog = ref(false);
const list = UI.dialogBackdrop;
const backdropFilter = ref<string | undefined>();

//Casos Especiales
watch(TextEstado_tramitador, () => {
  checkStatusInputs();
});

defineExpose({
  getUpDialogAdd,
});
</script>
