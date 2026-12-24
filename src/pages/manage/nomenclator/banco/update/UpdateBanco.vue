<template>
  <div class="">
    <q-dialog v-model="dialog" persistent :backdrop-filter="backdropFilter">
      <q-card>
        <q-card-section class="row items-center text-white q-pb-none text-h6 first-color q-pa-md">
          <span class="icon-text q-mx-sm">
            <q-icon name="edit" />
          </span>
          <span class="icon-text"
            >{{ STRINGS.edit.toUpperCase() }} - {{ STRINGS.bank.toUpperCase() }}</span
          >
        </q-card-section>
        <q-card-section>
          <div class="row flex justify-between">
            <div class="col-8">
              <q-input
                v-model="TextNombre_banco"
                ref="textNombre_banco"
                color="blue-8"
                :rules="validaciones_generales.rulesOnlyText"
                type="text"
                :label="STRINGS.name"
              />
            </div>
            <div class="col-3">
              <q-input
                ref="textCodigo_banco"
                v-model="TextCodigo_banco"
                color="blue-8"
                type="text"
                :rules="validaciones_generales.rulesOnlyUppercase"
                :label="STRINGS.code"
              />
            </div>

            <div class="col-12 q-mt-md">
              <p>{{ STRINGS.details }}:</p>
              <div class="app-surface-alt">
                <q-input v-model="TextDetalles_banco" class="q-pa-md" color="blue-8" autogrow />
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
                @click="Reset()"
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
import { BancoService } from 'src/services/manage/banco.service';

/* =================================================== */
/*  ===== DECLARACIONES REF ===== */
/* =================================================== */
const { notify_success, notify_error } = useNotify();

const emit = defineEmits(['ActualizarTabla']);

/* función para verificar si un valor existe en la API */
const CheckCode = async () => {
  return await BancoService.exists(STRINGS.codeField, String(TextCodigo_banco.value));
};

/* Comprueba que existan cambios y que el código key no sea repetido */
const CheckData = async () => {
  if (checkStatusInputs() != UI.disabledClass) {
    // Verificar si el código ya existe
    if (InputDifferent() && TextCodigo_banco.value !== TextCodigo_banco_copy.value) {
      if (await CheckCode()) {
        // Mostrar mensaje de error o alertar al usuario
        notify_error(STRINGS.duplicateCode);
        return textCodigo_banco.value.focus();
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
    nombre: TextNombre_banco.value.toUpperCase(),
    codigo: TextCodigo_banco.value,
    detalles: TextDetalles_banco.value.toUpperCase(),
  };

  try {
    await BancoService.update(_id.value, newItem);

    // Mostrar alerta positiva de éxito
    notify_success(`${STRINGS.bank} ${STRINGS.successEdit}`);
    emit('ActualizarTabla', true);
    Reset();
  } catch (error) {
    console.error(`Error al actualizar item ${STRINGS.bank}:`, error);
    notify_error(`${STRINGS.errorEdit} ${STRINGS.bank}`);
  }
};

/*Función que levanta el dialogo*/
const getUpDialogEdit = (row: any) => {
  /* Se levanta el dialogo */
  backdropFilter.value = list;
  dialog.value = true;

  //Contenido de modelos de los capos en pantalla
  TextNombre_banco.value = row.nombre;
  TextCodigo_banco.value = row.codigo;
  TextDetalles_banco.value = row.detalles;
  _id.value = row.id;

  //Copias de Seguridad
  TextNombre_banco_copy.value = row.nombre;
  TextCodigo_banco_copy.value = row.codigo;
  TextDetalles_banco_copy.value = row.detalles;
};

//Función para comprobar que los campos no estén vacíos
const InputEmpty = () => {
  if (TextCodigo_banco.value !== '' && TextNombre_banco.value !== '') return true;
  else return false;
};
/* Función para evaluar que los campos hallan sido modificados */
const InputDifferent = () => {
  return !(
    TextCodigo_banco.value === TextCodigo_banco_copy.value &&
    TextNombre_banco.value === TextNombre_banco_copy.value &&
    TextDetalles_banco.value === TextDetalles_banco_copy.value
  );
};

//Función para comprobar que los campos sean válidos
const InputRegularExpressions = () => {
  if (
    expRegulares.onlyText.test(TextNombre_banco.value) &&
    expRegulares.onlyUppercase.test(TextCodigo_banco.value)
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
  TextCodigo_banco.value = '';
  TextNombre_banco.value = '';
  TextDetalles_banco.value = '';
  disabledBtnSave.value = UI.disabledClass;
};

/* Variables del dialogo */
const dialog = ref(false);
const list = UI.dialogBackdrop;
const backdropFilter = ref<string | undefined>();

/* Referencias de variables de seguridad */
const TextCodigo_banco_copy = ref('');
const TextNombre_banco_copy = ref('');
const TextDetalles_banco_copy = ref('');
const _id = ref('');

/* Referencias de los modelos de los campos */
const TextNombre_banco = ref('');
const TextCodigo_banco = ref('');
const TextDetalles_banco = ref('');

/* Referencia del campo key */
const textCodigo_banco = ref<any>(null);

/* Referencia del botón de enviar datos */
const disabledBtnSave = ref(UI.disabledClass);

/* ("observador") que permite reaccionar a cambios en datos específicos del/los componente/s */
watch([TextCodigo_banco, TextNombre_banco, TextDetalles_banco], () => {
  checkStatusInputs();
});

/* Método para exponer funciones al componente Padre */
defineExpose({
  getUpDialogEdit,
});
</script>
