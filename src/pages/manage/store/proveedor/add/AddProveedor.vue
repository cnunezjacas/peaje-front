<template>
  <div class="">
    <q-dialog v-model="dialog" persistent ref="refDialogoAdd" :backdrop-filter="backdropFilter">
      <q-card style="width: 600px; max-width: 80vw">
        <q-card-section class="row items-center text-white q-pb-none text-h6 first-color q-pa-md">
          <span class="icon-text q-mx-sm">
            <q-icon :name="UtilsIcons(STRINGS.add)" />
          </span>
          <span class="icon-text">
            {{ imports.JoinCamelCase(STRINGS.proveedorLowercase, true).toUpperCase() }}
          </span>
        </q-card-section>

        <q-card-section>
          <div class="row flex justify-between">
            <div class="col-5">
              <q-input
                v-model.number="TextCodigo"
                ref="textCodigo"
                color="blue-8"
                :rules="validaciones_generales.rulesOnlyNumbers"
                type="text"
                :label="STRINGS.code"
                @keyup="checkStatusInputs"
              />
            </div>

            <div class="col-6">
              <q-input
                v-model="TextNombre"
                color="blue-8"
                :rules="validaciones_generales.rulesOnlyText"
                type="text"
                :label="STRINGS.name"
                maxlength="150"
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

<script setup>
import { ref } from 'vue';
import { STRINGS } from 'utils/string.js';
import validaciones_generales from 'src/utils/validaciones_generales';
import imports from 'src/utils/imports';
import { UtilsIcons } from 'src/utils/UtilsIcons.js';
import CheckField from 'src/utils/utils_axios/nomencladores/CheckField.js';
import { useNotify } from 'src/utils/notify/notify.js';
import { useApi } from 'src/composables/useApi';

const { notify_success, notify_error } = useNotify();
const { postData, fetchData } = useApi();

const emit = defineEmits(['ActualizarTabla']);

const dialog = ref(false);
const list = STRINGS.OpacityDialog;
const refDialogoAdd = ref(null);
const backdropFilter = ref(null);

const TextCodigo = ref(null);
const TextNombre = ref('');
const textCodigo = ref(null);

const disabledBtnSave = ref(STRINGS.desabilitar);

const CheckCode = async () => {
  const url = STRINGS.urlApiProveedor;
  const result = await CheckField(url, STRINGS.codigoBD, TextCodigo, fetchData);
  return result;
};

const SendData = async () => {
  if (checkStatusInputs() != STRINGS.desabilitar) {
    if (await CheckCode()) {
      notify_error(STRINGS.codigoRepetido);
      textCodigo.value.focus();
      return;
    }

    const newItem = {
      codigo: String(TextCodigo.value),
      nombre: TextNombre.value.trim(),
    };

    try {
      const { data, error } = await postData(STRINGS.urlApiProveedor, newItem);

      if (error || !data) {
        notify_error(`${STRINGS.errorAdd} ${STRINGS.supplier}`);
        return;
      }

      notify_success(`${STRINGS.supplier} ${STRINGS.successAdd}`);
      emit('ActualizarTabla', true);
      Reset();
    } catch (error) {
      console.error(`Error al crear ${STRINGS.supplier}:`, error);
      notify_error(`${STRINGS.errorAdd} ${STRINGS.supplier}`);
    }
  }
};

const getUpDialogAdd = () => {
  backdropFilter.value = list;
  dialog.value = true;
};

const Reset = () => {
  dialog.value = false;
  TextCodigo.value = null;
  TextNombre.value = '';
  disabledBtnSave.value = STRINGS.desabilitar;
};

const InputEmpty = () => {
  return TextCodigo.value !== null && TextCodigo.value !== '' && TextNombre.value.trim() !== '';
};

const InputRegularExpressions = () => {
  // El código es numérico positivo y el nombre texto (ya validados por reglas de Quasar)
  return true;
};

const checkStatusInputs = () => {
  if (InputEmpty() && InputRegularExpressions()) {
    disabledBtnSave.value = STRINGS.habilitar;
  } else {
    disabledBtnSave.value = STRINGS.desabilitar;
  }
  return disabledBtnSave.value;
};

defineExpose({
  getUpDialogAdd,
});
</script>
