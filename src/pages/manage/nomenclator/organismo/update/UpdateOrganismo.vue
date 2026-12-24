<template>
  <div class="">
    <q-dialog v-model="dialog" persistent :backdrop-filter="backdropFilter" class="dialog-lg">
      <q-card class="my-dialog-card">
        <q-card-section class="row items-center text-white q-pb-none text-h6 first-color q-pa-md">
          <span class="icon-text q-mx-sm">
            <q-icon name="edit" />
          </span>
          <span class="icon-text"
            >{{ STRINGS.edit.toUpperCase() }} - {{ STRINGS.organism.toUpperCase() }}</span
          >
        </q-card-section>

        <q-card-section>
          <div class="row flex justify-between">
            <div class="col-3">
              <q-input
                v-model="TextNombreAbrOrg"
                ref="textNombre_AbrOrg"
                color="blue-8"
                :rules="validaciones_generales.rulesOnlyUppercase"
                type="text"
                :label="STRINGS.abbreviation"
                @keyup="checkStatusInputs"
              />
            </div>
            <div class="col-8">
              <q-input
                v-model="TextNombreOrg"
                color="blue-8"
                type="text"
                :rules="validaciones_generales.rulesOnlyText"
                :label="STRINGS.name"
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
import { ref } from 'vue';
import { STRINGS } from 'src/utils/strings';
import { UI } from 'src/config/ui';
import { expRegulares } from 'src/utils/expresionesRegulares';
import validaciones_generales from 'src/utils/validacionesGenerales';
import { useNotify } from 'src/utils/notify/notify';
import { OrganismoService } from 'src/services/manage/organismo.service';

/* =================================================== */
/*  ===== DECLARACIONES ===== */
/* =================================================== */
const { notify_success, notify_error } = useNotify();

const emit = defineEmits(['ActualizarTabla']);

/* función para verificar si un valor existe en la API */
const CheckCode = async () => {
  return await OrganismoService.exists(
    STRINGS.acronym.toLocaleLowerCase(),
    String(TextNombreAbrOrg.value),
  );
};

/* Comprueba que existan cambios y que el código key no sea repetido */
const CheckData = async () => {
  if (checkStatusInputs() != UI.disabledClass) {
    // Verificar si el código ya existe
    if (InputDifferent() && TextNombreAbrOrg.value !== TextNombreAbrOrg_copy.value) {
      if (await CheckCode()) {
        // Mostrar mensaje de error o alertar al usuario
        notify_error(STRINGS.duplicateCode);
        return textNombre_AbrOrg.value.focus();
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
    nombre: TextNombreOrg.value.toUpperCase(),
    siglas: TextNombreAbrOrg.value,
  };

  try {
    await OrganismoService.update(_id.value, newItem);

    emit('ActualizarTabla', true);
    notify_success(`${STRINGS.organism} ${STRINGS.successEdit}`);
    Reset();
  } catch (error) {
    console.error(`Error al actualizar item ${STRINGS.organism}:`, error);
    notify_error(`${STRINGS.errorEdit} ${STRINGS.organism}`);
  }
};

/*Función que levanta el dialogo*/
const getUpDialogEdit = (row: any) => {
  backdropFilter.value = list;
  dialog.value = true;

  TextNombreAbrOrg.value = row.siglas;
  TextNombreOrg.value = row.nombre;
  _id.value = row.id;

  TextNombreOrg_copy.value = row.nombre;
  TextNombreAbrOrg_copy.value = row.siglas;
};

//Función para comprobar que los campos no estén vacíos
const InputEmpty = () => {
  if (TextNombreAbrOrg.value !== '' && TextNombreOrg.value !== '') return true;
  else return false;
};

/* Función para evaluar que los campos hallan sido modificados */
const InputDifferent = () => {
  return !(
    TextNombreAbrOrg.value === TextNombreAbrOrg_copy.value &&
    TextNombreOrg.value === TextNombreOrg_copy.value
  );
};

//Función para comprobar que los campos sean válidos
const InputRegularExpressions = () => {
  if (
    expRegulares.onlyText.test(TextNombreOrg.value) &&
    expRegulares.onlyUppercase.test(TextNombreAbrOrg.value)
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
  TextNombreOrg.value = '';
  TextNombreAbrOrg.value = '';
  disabledBtnSave.value = UI.disabledClass;
};

/* Variables del dialogo */
const dialog = ref(false);
const list = UI.dialogBackdrop;
const backdropFilter = ref<string | undefined>();

//Campos Originales
const TextNombreOrg = ref('');
const TextNombreAbrOrg = ref('');
const _id = ref('');

//Campos Copias
const TextNombreOrg_copy = ref('');
const TextNombreAbrOrg_copy = ref('');

/* Referencia del campo key */
const textNombre_AbrOrg = ref<any>(null);

/* Referencia del botón de enviar datos */
const disabledBtnSave = ref(UI.disabledClass);

/* Método para exponer funciones al componente Padre */
defineExpose({
  getUpDialogEdit,
});
</script>
