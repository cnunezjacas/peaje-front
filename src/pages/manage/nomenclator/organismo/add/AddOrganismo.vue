<template>
  <div class="">
    <q-dialog v-model="dialog" persistent :backdrop-filter="backdropFilter" class="dialog-lg">
      <q-card class="my-dialog-card">
        <q-card-section class="row items-center text-white q-pb-none text-h6 first-color q-pa-md">
          <span class="icon-text q-mx-sm">
            <q-icon name="note_add" />
          </span>
          <span class="icon-text"
            >{{ STRINGS.add.toUpperCase() }} - {{ STRINGS.organism.toUpperCase() }}</span
          >
        </q-card-section>

        <q-card-section>
          <div class="row flex justify-between">
            <div class="col-4">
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
            <div class="col-7">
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
                @click="SendData"
                :label="STRINGS.save"
                color="blue-8"
                :class="disabledBtnSave"
              />
            </div>

            <div class="">
              <q-btn
                icon="close"
                flat
                :label="STRINGS.close"
                @click="Reset"
                class="btn btn-white"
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
/* Importaciones */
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

/* Inicialización del Emit */
const emit = defineEmits(['ActualizarTabla']);

/* función para verificar si un valor existe en la API */
const CheckCode = async () => {
  return await OrganismoService.exists(
    STRINGS.acronym.toLocaleLowerCase(),
    String(TextNombreAbrOrg.value),
  );
};

/*Funcion de procesado de Datos*/
const SendData = async () => {
  if (checkStatusInputs() != UI.disabledClass) {
    if (await CheckCode()) {
      // Key  repetida Mostrar mensaje de error o alertar al usuario
      notify_error(STRINGS.duplicateAcronym);
      return textNombre_AbrOrg.value.focus();
    } else {
      const newItem = {
        nombre: TextNombreOrg.value.toUpperCase(),
        siglas: TextNombreAbrOrg.value,
      };
      try {
        await OrganismoService.create(newItem);

        emit('ActualizarTabla', true);
        notify_success(`${STRINGS.organism} ${STRINGS.successAdd}`);
        Reset();
      } catch (error) {
        console.error(`Error al crear item ${STRINGS.organism}:`, error);
        notify_error(`${STRINGS.errorAdd} ${STRINGS.organism}`);
      }
    }
  }
};

//Función para comprobar que los campos no estén vacíos
const InputEmpty = () => {
  if (TextNombreAbrOrg.value.trim() !== '' && TextNombreOrg.value.trim() !== '') return true;
  else return false;
};

//Función para comprobar que los campos sean válidos
const InputRegularExpressions = () => {
  if (
    expRegulares.onlyUppercase.test(TextNombreAbrOrg.value) &&
    expRegulares.onlyText.test(TextNombreOrg.value)
  )
    return true;
  else return false;
};

//Función para comprobar los campos y habilitar botón GUARDAR
const checkStatusInputs = () => {
  const isValid = InputEmpty() && InputRegularExpressions();
  disabledBtnSave.value = isValid ? '' : UI.disabledClass;
  return disabledBtnSave.value;
};

/*Función que levanta el dialogo*/
const getUpDialogAdd = () => {
  backdropFilter.value = list;
  dialog.value = true;
};

/*Función para limpiar los campos del dialogo luego del submit*/
const Reset = () => {
  dialog.value = false;
  TextNombreOrg.value = '';
  TextNombreAbrOrg.value = '';
  disabledBtnSave.value = UI.disabledClass;
};

//Ref dialogo
const dialog = ref(false);
const list = UI.dialogBackdrop;
const backdropFilter = ref<string | undefined>();

//Ref Variables
const TextNombreOrg = ref('');
const TextNombreAbrOrg = ref('');

//Ref key
const textNombre_AbrOrg = ref<any>(null);

//Ref BtnSave
const disabledBtnSave = ref(UI.disabledClass);

/* Exponer variables o funciones al fichero padre */
defineExpose({
  getUpDialogAdd,
});
</script>
