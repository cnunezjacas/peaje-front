<template>
  <div class="">
    <q-dialog v-model="dialog" persistent ref="refDialogoUpdate" :backdrop-filter="backdropFilter">
      <q-card style="width: 600px; max-width: 80vw">
        <q-card-section class="row items-center text-white q-pb-none text-h6 first-color q-pa-md">
          <span class="icon-text q-mx-sm">
            <q-icon name="edit" />
          </span>
          <span class="icon-text">
            {{ imports.JoinCamelCase(STRINGS.supplierKey).toUpperCase() }}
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

<script setup lang="ts">
import { ref } from 'vue';
import { STRINGS } from 'src/utils/strings';
import { UI } from 'src/config/ui';
import validaciones_generales from 'src/utils/validacionesGenerales';
import imports from 'src/utils/imports';
import { useNotify } from 'src/utils/notify/notify';
import { expRegulares } from 'src/utils/expresionesRegulares';
import { ProveedorService } from 'src/services/manage/proveedor.service';
import type { Proveedor, ProveedorPayload } from 'src/types/proveedor';

const { notify_success, notify_error } = useNotify();

const emit = defineEmits(['ActualizarTabla']);

const dialog = ref(false);
const list = UI.dialogBackdrop;
const refDialogoUpdate = ref<any>(null);
const backdropFilter = ref<string | null>(null);

const TextCodigo = ref<number | string | null>(null);
const TextNombre = ref('');
const TextId = ref('');
const textCodigo = ref<any>(null);

/* Copias */
const TextCodigo_copy = ref<number | string | null>(null);
const TextNombre_copy = ref('');

const disabledBtnSave = ref(UI.disabledClass);

const SendData = async () => {
  if (checkStatusInputs() != UI.disabledClass) {
    const updateItem: ProveedorPayload = {
      codigo: String(TextCodigo.value),
      nombre: TextNombre.value.trim(),
    };

    try {
      await ProveedorService.update(TextId.value, updateItem);

      notify_success(`${STRINGS.supplier} ${STRINGS.successEdit}`);
      emit('ActualizarTabla', true);
      Reset();
    } catch (error) {
      console.error(`Error al actualizar ${STRINGS.supplier}:`, error);
      notify_error(`${STRINGS.errorEdit} ${STRINGS.supplier}`);
    }
  }
};

const getUpDialogEdit = (row: Proveedor) => {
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
  disabledBtnSave.value = UI.disabledClass;
};

const InputEmpty = () => {
  return TextCodigo.value !== null && TextCodigo.value !== '' && TextNombre.value.trim() !== '';
};

const InputRegularExpressions = () => {
  if (
    expRegulares.onlyNumber.test(String(TextCodigo.value)) &&
    expRegulares.onlyText.test(TextNombre.value.trim())
  )
    return true;
  else return false;
};

/* Función para evaluar que los campos hayan sido modificados */
const InputDifferent = () => {
  return !(
    String(TextCodigo.value) === String(TextCodigo_copy.value) &&
    TextNombre.value === TextNombre_copy.value
  );
};

const checkStatusInputs = () => {
  const isValid = InputEmpty() && InputRegularExpressions() && InputDifferent();
  disabledBtnSave.value = isValid ? '' : UI.disabledClass;
  return disabledBtnSave.value;
};

defineExpose({
  getUpDialogEdit,
});
</script>
