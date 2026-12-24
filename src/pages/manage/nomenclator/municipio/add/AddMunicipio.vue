<template>
  <div class="">
    <q-dialog v-model="dialog" persistent ref="refDialogoAdd" :backdrop-filter="backdropFilter">
      <q-card>
        <q-card-section class="row items-center text-white q-pb-none text-h6 first-color q-pa-md">
          <span class="icon-text q-mx-sm">
            <q-icon name="note_add" />
          </span>
          <span class="icon-text"
            >{{ STRINGS.add.toUpperCase() }} - {{ STRINGS.municipality.toUpperCase() }}</span
          >
        </q-card-section>

        <q-card-section>
          <div class="row flex justify-between">
            <div class="col-5">
              <q-input
                v-model="TextNombre_mun"
                color="blue-8"
                :rules="validaciones_generales.rulesOnlyText"
                type="text"
                :label="STRINGS.name"
                @keyup="checkStatusInputs"
              />
            </div>
            <div class="col-5">
              <q-input
                ref="textCodigo_Mun"
                v-model="TextCodigo_mun"
                color="blue-8"
                type="text"
                :rules="validaciones_generales.rulesOnlyNumbers"
                :label="STRINGS.code"
                @keyup="checkStatusInputs"
              />
            </div>

            <div class="col-12 q-mt-md">
              <q-select
                v-model="SelectNombre_prov"
                ref="selectProv"
                @update:model-value="SelectNombre_prov = $event"
                :options="options"
                :label="STRINGS.province"
                :rules="validaciones_generales.rulesNoEmpty"
              />
            </div>
          </div>
        </q-card-section>

        <q-card-section>
          <div class="flex justify-between">
            <div class="">
              <q-btn
                icon="check"
                @click="SendData()"
                :label="STRINGS.save"
                :class="disabledBtnSave"
                color="blue-8"
              />
            </div>

            <div class="">
              <q-btn
                icon="close"
                @click="Reset"
                flat
                :label="STRINGS.close"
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
import { ref, watch, onBeforeMount } from 'vue';
import { STRINGS } from 'src/utils/strings';
import { UI } from 'src/config/ui';
import { expRegulares } from 'src/utils/expresionesRegulares';
import validaciones_generales from 'src/utils/validacionesGenerales';
import { useNotify } from 'src/utils/notify/notify';
import { MunicipioService } from 'src/services/manage/municipio.service';
import { CatalogoService } from 'src/services/nomenclador/catalogo.service';

/* =================================================== */
/*  ===== DECLARACIONES ===== */
/* =================================================== */
const { notify_success, notify_error } = useNotify();

/* Función encargada de realizar la petición y retornar el listado de provincias */
const loadProvincias = async () => {
  try {
    const provincias = await CatalogoService.getProvincias();
    options.value = provincias.map((provincia) => ({
      label: provincia.nombre,
      value: provincia.id,
    }));
  } catch (error) {
    console.error('Error al cargar provincias:', error);
    notify_error(STRINGS.tablesLoadError);
    options.value = [];
  }
};

/* onBeforeMount: se ejecuta justo antes de que el componente se monte en el DOM. */
onBeforeMount(async () => {
  await loadProvincias();
});

/* Inicialización del Emit */
const emit = defineEmits(['ActualizarTabla']);

/* función para verificar si un valor existe en la API */
const CheckCode = async () => {
  return await MunicipioService.exists(STRINGS.codeField, Number(TextCodigo_mun.value));
};

/*Funcion de procesado de Datos*/
const SendData = async () => {
  if (checkStatusInputs() != UI.disabledClass) {
    // Verificar si el código ya existe
    if (await CheckCode()) {
      // Mostrar mensaje de error o alertar al usuario
      notify_error(STRINGS.duplicateCode);
      //Focus del campo Código
      return textCodigo_Mun.value.focus();
    } else {
      const newItem = {
        codigo: Number(TextCodigo_mun.value),
        nombre: TextNombre_mun.value,
        provincia_id: SelectNombre_prov.value['value'],
      };

      try {
        await MunicipioService.create(newItem);

        notify_success(`${STRINGS.municipality} ${STRINGS.successAdd}`);
        emit('ActualizarTabla', true);
        Reset();
      } catch (error) {
        console.error(`Error al crear item ${STRINGS.municipality}:`, error);
        notify_error(`${STRINGS.errorAdd} ${STRINGS.municipality}`);
      }
    }
  }
};

//Función para comprobar que los campos no estén vacíos
const InputEmpty = () => {
  if (
    TextNombre_mun.value.trim() !== '' &&
    TextCodigo_mun.value.trim() !== '' &&
    SelectNombre_prov.value !== ''
  )
    return true;
  else return false;
};

//Función para comprobar que los campos sean válidos
const InputRegularExpressions = () => {
  if (
    expRegulares.onlyNumber.test(TextCodigo_mun.value) &&
    expRegulares.onlyText.test(TextNombre_mun.value)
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
const getUpDialogAdd = async () => {
  backdropFilter.value = list;
  dialog.value = true;
  await loadProvincias();
};

/*Función para limpiar los campos del dialogo luego del submit*/
const Reset = () => {
  dialog.value = false;
  TextCodigo_mun.value = '';
  TextNombre_mun.value = '';
  SelectNombre_prov.value = '';
  disabledBtnSave.value = UI.disabledClass;
};

//Ref dialogo
const dialog = ref(false);
const list = UI.dialogBackdrop;
const backdropFilter = ref(null);
const refDialogoAdd = ref(null);

//Ref Variables
const TextCodigo_mun = ref<any>('');
const TextNombre_mun = ref<any>('');
const SelectNombre_prov = ref<any>('');
const selectProv = ref<any>(null);
const options = ref<any[]>([]);

//Ref key
const textCodigo_Mun = ref<any>(null);

//Ref BtnSave
const disabledBtnSave = ref(UI.disabledClass);

//Casos Especiales
watch(SelectNombre_prov, () => {
  checkStatusInputs();
});

/* Exponer variables o funciones al fichero padre */
defineExpose({
  getUpDialogAdd,
});
</script>
