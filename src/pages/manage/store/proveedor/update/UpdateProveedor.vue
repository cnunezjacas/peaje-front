<template>
  <div class="">
    <q-dialog v-model="dialog" persistent ref="refDialogoUpdate" :backdrop-filter="backdropFilter">
      <q-card style="width: 600px; max-width: 80vw">
        <q-card-section class="row items-center text-white q-pb-none text-h6 first-color q-pa-md">
          <span class="icon-text q-mx-sm">
            <q-icon name="edit" />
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
import { useNotify } from 'src/utils/notify/notify.js';
import { useApi } from 'src/composables/useApi';
import { expRegulares } from 'src/utils/expresiones_regulares';

const { notify_success, notify_error } = useNotify();
const { patchData } = useApi();

const emit = defineEmits(['ActualizarTabla']);

const dialog = ref(false);
const list = STRINGS.OpacityDialog;
const refDialogoUpdate = ref(null);
const backdropFilter = ref(null);

const TextCodigo = ref(null);
const TextNombre = ref(null);
const TextId = ref(null);
const textCodigo = ref(null);

/* Copias */
const TextCodigo_copy = ref(null);
const TextNombre_copy = ref(null);

const disabledBtnSave = ref(STRINGS.desabilitar);

const SendData = async () => {
  if (checkStatusInputs() != STRINGS.desabilitar) {
    const updateItem = {
      codigo: String(TextCodigo.value),
      nombre: TextNombre.value.trim(),
    };

    try {
      const url = `${STRINGS.urlApiProveedor}/${TextId.value}`;
      const { data, error } = await patchData(url, updateItem);

      if (error || !data) {
        notify_error(`${STRINGS.errorEdit} ${STRINGS.supplier}`);
        return;
      }

      notify_success(`${STRINGS.supplier} ${STRINGS.successEdit}`);
      emit('ActualizarTabla', true);
      Reset();
    } catch (error) {
      console.error(`Error al actualizar ${STRINGS.supplier}:`, error);
      notify_error(`${STRINGS.errorEdit} ${STRINGS.supplier}`);
    }
  }
};

const getUpDialogEdit = (row) => {
  backdropFilter.value = list;
  dialog.value = true;
  TextId.value = row.id;
  TextCodigo.value = row.codigo;
  TextNombre.value = row.nombre;

  TextCodigo_copy.value = row.codigo;
  TextNombre_copy.value = row.nombre;
  checkStatusInputs();
};

const Reset = () => {
  dialog.value = false;
  TextCodigo.value = null;
  TextNombre.value = '';
  TextId.value = '';
  disabledBtnSave.value = STRINGS.desabilitar;
};

const InputEmpty = () => {
  return TextCodigo.value !== null && TextCodigo.value !== '' && TextNombre.value.trim() !== '';
};

const InputRegularExpressions = () => {
  if (
    expRegulares.onlyNumber.test(TextCodigo.value) &&
    expRegulares.onlyText.test(TextNombre.value.trim())
  )
    return true;
  else return false;
};

/* Función para evaluar que los campos hayan sido modificados */
const InputDifferent = () => {
  return !(
    TextCodigo.value === TextCodigo_copy.value && TextNombre.value === TextNombre_copy.value
  );
};

const checkStatusInputs = () => {
  const isValid = InputEmpty() && InputRegularExpressions() && InputDifferent();
  disabledBtnSave.value = isValid ? '' : STRINGS.desabilitar;
  return disabledBtnSave.value;
};

defineExpose({
  getUpDialogEdit,
});
</script>
