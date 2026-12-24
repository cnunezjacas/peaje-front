<template>
  <div class="">
    <q-dialog
      v-model="dialog"
      persistent
      full-width
      ref="refDialogoAdd"
      :backdrop-filter="backdropFilter"
    >
      <q-card class="my-dialog-card">
        <q-card-section class="row items-center text-white q-pb-none text-h6 first-color q-pa-md">
          <span class="icon-text q-mx-sm">
            <q-icon name="note_add" />
          </span>
          <span class="icon-text"
            >{{ STRINGS.add.toUpperCase() }} {{ STRINGS.clientKey.toUpperCase() }}</span
          >
        </q-card-section>

        <q-card-section>
          <!-- codigo,categoria y nombre -->
          <div class="row flex justify-between q-mb-md">
            <div class="col-3">
              <q-input
                v-model="TextNombre_cliente"
                color="blue-8"
                type="text"
                :rules="validacionesGenerales.rulesOnlyText"
                lazy-rules
                :label="STRINGS.name"
                @keyup="checkStatusInputs"
              />
            </div>

            <div class="col-2">
              <q-input
                v-model="TextCodigo_cliente"
                color="blue-8"
                type="text"
                :rules="validacionesGenerales.rulesNumberAndHyphen"
                :label="STRINGS.code"
                lazy-rules
                @keyup="checkStatusInputs"
              />
            </div>

            <div class="col-2">
              <q-select
                v-model="TextCategoria_cliente"
                color="blue-8"
                :options="options"
                :rules="validacionesGenerales.rulesNoEmpty"
                lazy-rules
                :label="STRINGS.category"
                @keyup="checkStatusInputs"
              />
            </div>

            <div class="col-1">
              <q-input
                v-model="TextSiglas_cliente"
                color="blue-8"
                type="text"
                :rules="validacionesGenerales.rulesOnlyUppercase"
                lazy-rules
                :label="STRINGS.acronym"
                @keyup="checkStatusInputs"
              />
            </div>

            <div class="col-2">
              <q-select
                v-model="TextEstacion_cliente"
                color="blue-8"
                :options="options"
                disable
                :rules="validacionesGenerales.rulesNoEmpty"
                lazy-rules
                :label="STRINGS.station"
                @keyup="checkStatusInputs"
              />
            </div>
          </div>

          <!-- siglas,estación y Organismo -->
          <div class="row flex justify-between">
            <div class="col-2">
              <Phone ref="refPhone" @UpdatePhone="UpdatePhone" />
            </div>

            <div class="col-9">
              <div class="row flex justify-between">
                <div class="col-2 q-mb-xl">
                  <q-select
                    v-model="TextOrganismo_cliente"
                    color="blue-8"
                    :options="optionsOrganismo"
                    :rules="validacionesGenerales.rulesNoEmpty"
                    lazy-rules
                    :label="STRINGS.organismLabel"
                    @keyup="checkStatusInputs"
                  />
                </div>

                <div class="col-3 q-mb-xl">
                  <q-input
                    v-model="TextIdTributaria_cliente"
                    color="blue-8"
                    type="text"
                    :rules="validacionesGenerales.rulesOnlyNumbers"
                    lazy-rules
                    :label="STRINGS.taxId"
                    @keyup="checkStatusInputs"
                  />
                </div>

                <div class="col-3 q-mb-xl">
                  <q-input
                    v-model="TextRegistroComercial_cliente"
                    color="blue-8"
                    type="text"
                    :rules="validacionesGenerales.rulesFullTextAndNumber"
                    lazy-rules
                    :label="STRINGS.commercialRegistry"
                    @keyup="checkStatusInputs"
                  />
                </div>

                <div class="col-3 q-mb-xl">
                  <q-input
                    v-model="TextRegistroMercantil_cliente"
                    color="blue-8"
                    type="text"
                    :rules="validacionesGenerales.rulesFullTextAndNumber"
                    lazy-rules
                    :label="STRINGS.mercantileRegistry"
                    @keyup="checkStatusInputs"
                  />
                </div>

                <!-- Continuidad de Items -->

                <div class="col-2 q-mb-xl">
                  <q-select
                    v-model="TextSelectNombre_prov"
                    color="blue-8"
                    :options="optionsProvincia"
                    :rules="validacionesGenerales.rulesNoEmpty"
                    lazy-rules
                    :label="imports.capitalizeWords(STRINGS.provinceKey)"
                    @keyup="checkStatusInputs"
                  />
                </div>

                <div class="col-2 q-mb-xl">
                  <q-select
                    v-model="TextSelectNombre_mun"
                    color="blue-8"
                    :options="optionsMunicipio"
                    :disable="optionsMunicipio.length === 0 ? true : disabledSelectMun"
                    :rules="validacionesGenerales.rulesNoEmpty"
                    lazy-rules
                    :label="imports.capitalizeWords(STRINGS.municipalityKey)"
                    @keyup="checkStatusInputs"
                  />
                </div>

                <div class="col-7 q-mb-xl">
                  <q-input
                    v-model="TextDireccion_cliente"
                    color="blue-8"
                    type="text"
                    :rules="validacionesGenerales.rulesAddress"
                    lazy-rules
                    :label="STRINGS.address"
                    @keyup="checkStatusInputs"
                  />
                </div>

                <!-- Items 3era fila -->

                <div class="col-12">
                  <!-- Banco CUC & Banco CUP-->
                  <div class="row flex justify-between">
                    <div class="col-5">
                      <p>{{ STRINGS.accountCUC.toUpperCase() }}</p>
                    </div>

                    <div class="col-5">
                      <p>{{ STRINGS.accountCUP.toUpperCase() }}</p>
                    </div>
                  </div>
                  <div class="row flex justify-between border-box-bank-box-small">
                    <div class="col-5">
                      <q-input
                        v-model="TextCuenta_CUC"
                        ref="textCuenta_CUC"
                        color="blue-8"
                        maxlength="19"
                        type="text"
                        :rules="validacionesGenerales.rulesCardOfBank"
                        :label="STRINGS.accountNumber"
                        @keyup="checkStatusInputs"
                      />
                    </div>

                    <div class="col-5">
                      <q-input
                        ref="textCuenta_CUP"
                        v-model="TextCuenta_CUP"
                        color="blue-8"
                        type="text"
                        :rules="validacionesGenerales.rulesCardOfBank"
                        :label="STRINGS.accountNumber"
                        @keyup="checkStatusInputs"
                      />
                    </div>
                  </div>
                </div>
              </div>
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
import { ref, watch, onBeforeMount } from 'vue';
import { STRINGS } from 'src/utils/strings';
import { UI } from 'src/config/ui';
//import api from 'src/axios.js'
//import CheckBankAccount from 'utils/utilsAxios/entity/CheckBankAccount.js'
import { expRegulares } from 'src/utils/expresionesRegulares';
import validacionesGenerales from 'utils/validacionesGenerales';
import { CatalogoService } from 'src/services/nomenclador/catalogo.service';
import imports from 'src/utils/imports';
import Phone from 'src/pages/utils/PhoneNumberInput.vue';
import { useNotify } from 'src/utils/notify/notify';

/* =================================================== */
/*  ===== DECLARACIONES REF ===== */
/* =================================================== */
const { notify_success /*, notify_warning, notify_error*/ } = useNotify();

const options = ref<Array<string | { label: string; value: string }>>([]);
const optionsOrganismo = ref<{ label: string; value: string }[]>([]);
const optionsProvincia = ref<{ label: string; value: string }[]>([]);
const optionsMunicipio = ref<{ label: string; value: string }[]>([]);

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
  TextNombre_cliente.value = '';
  TextCodigo_cliente.value = '';
  TextCategoria_cliente.value = '';
  TextSiglas_cliente.value = '';
  TextEstacion_cliente.value = '';
  TextOrganismo_cliente.value = '';
  TextCuenta_CUC.value = '';
  TextCuenta_CUP.value = '';
  TextIdTributaria_cliente.value = '';
  TextRegistroComercial_cliente.value = '';
  TextRegistroMercantil_cliente.value = '';
  TextSelectNombre_prov.value = '';
  TextDireccion_cliente.value = '';
};

const InputEmpty = () => {
  if (
    TextCodigo_cliente.value.trim() !== '' &&
    TextNombre_cliente.value.trim() !== '' &&
    TextCategoria_cliente.value !== '' &&
    TextSiglas_cliente.value !== '' &&
    /*  TextEstacion_cliente.value !== '' && */
    TextNumerosTelefonicos_cliente.value !== '' &&
    TextOrganismo_cliente.value !== '' &&
    TextCuenta_CUC.value !== '' &&
    TextCuenta_CUP.value !== '' &&
    TextIdTributaria_cliente.value !== '' &&
    TextRegistroComercial_cliente.value !== '' &&
    TextRegistroMercantil_cliente.value !== '' &&
    TextSelectNombre_prov.value !== '' &&
    TextSelectNombre_mun.value !== '' &&
    TextDireccion_cliente.value !== ''
  )
    return true;
  else return false;
};

const InputRegularExpressions = () => {
  if (
    expRegulares.onlyText.test(TextNombre_cliente.value) &&
    expRegulares.numberAndHyphen.test(TextCodigo_cliente.value) &&
    expRegulares.onlyUppercase.test(TextSiglas_cliente.value) &&
    expRegulares.cardOfBank.test(TextCuenta_CUC.value) &&
    expRegulares.cardOfBank.test(TextCuenta_CUP.value) &&
    expRegulares.onlyNumber.test(TextIdTributaria_cliente.value) &&
    expRegulares.TextAndNumber.test(TextRegistroComercial_cliente.value) &&
    expRegulares.TextAndNumber.test(TextRegistroMercantil_cliente.value) &&
    expRegulares.numberPhoneSlash.test(TextNumerosTelefonicos_cliente.value)
  )
    return true;
  else return false;
};

const checkStatusInputs = () => {
  const isValid = InputEmpty() && InputRegularExpressions();
  disabledBtnSave.value = isValid ? '' : UI.disabledClass;
  return disabledBtnSave.value;
};

//Variables Cliente
const TextCodigo_cliente = ref('');
const TextNombre_cliente = ref('');
const TextCategoria_cliente = ref('');
const TextSiglas_cliente = ref('');
const TextEstacion_cliente = ref('');
const TextOrganismo_cliente = ref<any>('');
const TextCuenta_CUC = ref('');
const TextCuenta_CUP = ref('');
const TextSelectNombre_prov = ref<any>('');
const TextSelectNombre_mun = ref<any>('');
const TextDireccion_cliente = ref('');
const TextIdTributaria_cliente = ref('');
const TextRegistroComercial_cliente = ref('');
const TextRegistroMercantil_cliente = ref('');
const TextNumerosTelefonicos_cliente = ref('');

const refPhone = ref<any>(null);

const disabledSelectMun = ref(true);

//REF Banco

const disabledBtnSave = ref(UI.disabledClass);

//Ref Dialog
const dialog = ref(false);
const list = UI.dialogBackdrop;
const backdropFilter = ref<string | undefined>();

//Casos Especiales
watch(TextSelectNombre_prov, async (newVal: any) => {
  const provinciaId = newVal?.value ?? newVal;
  if (provinciaId) {
    try {
      const municipios = await CatalogoService.getMunicipios(String(provinciaId));
      optionsMunicipio.value = municipios.map((municipio) => ({
        label: municipio.nombre,
        value: municipio.id ?? municipio._id ?? '',
      }));
    } catch (error) {
      console.error('Error al cargar municipios:', error);
      optionsMunicipio.value = [];
    }
  }
  disabledSelectMun.value = false;
  TextSelectNombre_mun.value = '';
  checkStatusInputs();
});

watch(TextSelectNombre_mun, () => {
  checkStatusInputs();
});

watch(TextOrganismo_cliente, () => {
  checkStatusInputs();
});

watch(TextCategoria_cliente, () => {
  checkStatusInputs();
});

watch(TextNumerosTelefonicos_cliente, (newVal) => {
  console.log('newVal:' + newVal);
  checkStatusInputs();
});

const UpdatePhone = (value: any) => {
  if (value !== null) TextNumerosTelefonicos_cliente.value = refPhone.value.getPhone();
};

defineExpose({
  getUpDialogAdd,
});
</script>
