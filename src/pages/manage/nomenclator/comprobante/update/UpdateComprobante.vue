<template>
  <div class="">
    <q-dialog v-model="dialog" persistent :backdrop-filter="backdropFilter">
      <q-card style="width: 600px; max-width: 80vw">
        <q-card-section class="row items-center text-white q-pb-none text-h6 first-color q-pa-md">
          <span class="icon-text q-mx-sm">
            <q-icon name="edit" />
          </span>
          <span class="icon-text"
            >{{ STRINGS.edit.toUpperCase() }} - {{ STRINGS.voucher.toUpperCase() }}</span
          >
        </q-card-section>

        <q-card-section>
          <div class="row flex justify-between q-mb-lg">
            <div class="col-5">
              <q-input
                v-model="TextNombre_Comprobante"
                ref="textNombre_Comprobante"
                color="blue-8"
                :rules="validaciones_generales.rulesFullTextAndNumber"
                type="text"
                :label="STRINGS.name"
                @keyup="checkStatusInputs"
              />
            </div>
            <div class="col-5">
              <q-input
                ref="textCodigo_comprobante"
                v-model="TextCodigo_comprobante"
                color="blue-8"
                type="text"
                :rules="validaciones_generales.rulesUppercaseAndNumber"
                :label="STRINGS.code"
                @keyup="checkStatusInputs"
              />
            </div>
          </div>

          <div class="row flex justify-between q-mb-lg">
            <div class="col-12">
              <q-select
                v-model="TextNomenclador_comprobante"
                ref="textNomenclador_exento"
                :options="options"
                :rules="rulesNomenclador_comprobante"
                disable
                color="blue-8"
                :label="STRINGS.nomenclator"
                @onchange="checkStatusInputs"
              >
                <!-- Slot para agregar un botón al final del select -->
                <template v-slot:append>
                  <q-btn flat dense icon="add" aria-label="Agregar ítem" @click="openModal" />
                </template>
              </q-select>
            </div>
          </div>

          <div class="row flex justify-between q-mb-lg">
            <div class="col-5">
              <q-input
                ref="textValor_comprobante"
                v-model="TextValor_comprobante"
                color="blue-8"
                type="text"
                :rules="validaciones_generales.rulesExchangeRate"
                :label="STRINGS.value"
                @keyup="checkStatusInputs"
              />
            </div>
            <div class="col-5">
              <q-select
                v-model="TextMoneda_comprobante"
                ref="textMoneda_comprobante"
                :options="optionsMoneda"
                :rules="validaciones_generales.rulesNoEmpty"
                color="blue-8"
                :label="STRINGS.currency"
                @onchange="checkStatusInputs"
              >
              </q-select>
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
/* Importaciones */
import { ref, onBeforeMount, watch } from 'vue';
import { STRINGS } from 'src/utils/strings';
import { UI } from 'src/config/ui';
import { expRegulares } from 'src/utils/expresionesRegulares';
import validaciones_generales from 'src/utils/validacionesGenerales';
import { useNotify } from 'src/utils/notify/notify';
import { ComprobanteService } from 'src/services/manage/comprobante.service';
import { CatalogoService } from 'src/services/nomenclador/catalogo.service';

/* =================================================== */
/*  ===== DECLARACIONES REF ===== */
/* =================================================== */
const { notify_success, notify_error, notify_warning } = useNotify();

/* Carga todas las monedas de la BD */
const loadCoins = async () => {
  try {
    const monedas = await CatalogoService.getMonedas();
    optionsMoneda.value = monedas.map((moneda) => ({
      label: moneda.siglas,
      value: moneda.id,
      tasa: moneda.tasa,
    }));
  } catch (error) {
    console.error('Error al cargar monedas:', error);
    notify_error(STRINGS.tablesLoadError);
    optionsMoneda.value = [];
  }
};

/* Funcion encargada de asignar label y value de la moneda traida de BD */
const loadCoinsSelected = async (moneda: string) => {
  optionsMoneda.value.forEach((element) => {
    if (element.label === moneda)
      TextMoneda_comprobante.value = { label: element.label, value: element.value };
  });
};

/*
  Método del ciclo de VUE
  Cuándo se ejecuta: Justo antes de que el componente se monte en el DOM
 */
onBeforeMount(() => {
  loadCoins();
});

/* función para verificar si un valor existe en la API */
const CheckCode = async () => {
  return await ComprobanteService.exists(STRINGS.codeField, String(TextCodigo_comprobante.value));
};

/* Comprueba que existan cambios y que el código key no sea repetido */
const CheckData = async () => {
  if (checkStatusInputs() != UI.disabledClass) {
    // Verificar si el código ya existe
    if (InputDifferent() && TextCodigo_comprobante.value !== TextCodigo_comprobante_copy.value) {
      if (await CheckCode()) {
        // Mostrar mensaje de error o alertar al usuario
        notify_error(STRINGS.duplicateCode);
        return textCodigo_comprobante.value.focus();
      } else {
        SendData();
      }
    } else {
      SendData();
    }
  }
};

const emit = defineEmits(['ActualizarTabla']);

const openModal = () => {
  notify_warning('Implementar');
};

const rulesNomenclador_comprobante = validaciones_generales.rulesNoEmpty;
const options = [1, 2, 3, 4];

/*Funcion de procesado de Datos*/
const SendData = async () => {
  const newItem = {
    nombre: TextNombre_Comprobante.value,
    codigo: TextCodigo_comprobante.value,
    valor: Number(TextValor_comprobante.value),
    //TODO: nomenclador: Number(TextNomenclador_comprobante.value),
    moneda_id: TextMoneda_comprobante.value['value'],
    /*TODO: detalles: TextDetalles_exento.value,*/
  };

  try {
    await ComprobanteService.update(_id.value, newItem);
    // Mostrar alerta positiva de éxito

    emit('ActualizarTabla', true);
    notify_success(`${STRINGS.voucher} ${STRINGS.successEdit}`);
    Reset();
  } catch (error) {
    console.error(`Error al actualizar item ${STRINGS.voucher}:`, error);
    notify_error(`${STRINGS.errorEdit} ${STRINGS.voucher}`);
  }
};

/*Función que levanta el dialogo*/
const getUpDialogEdit = async (row: any) => {
  backdropFilter.value = list;
  dialog.value = true;

  TextNombre_Comprobante.value = row.nombre;
  TextCodigo_comprobante.value = row.codigo;

  TextMoneda_comprobante.value = { label: row.moneda?.siglas, value: row.moneda?.id };
  TextValor_comprobante.value = String(row.valor);
  // TextNomenclador_comprobante.value = nomenclador
  _id.value = row.id;

  //Copias de Seguridad
  TextNombre_Comprobante_copy.value = row.nombre;
  TextCodigo_comprobante_copy.value = row.codigo;
  TextMoneda_comprobante_copy.value = { label: row.moneda?.siglas, value: row.moneda?.id };
  TextValor_comprobante_copy.value = String(row.valor);
  // TextNomenclador_comprobante_copy.value = nomenclador
  await loadCoinsSelected(TextMoneda_comprobante.value);
};

//Función para comprobar que los campos no estén vacíos
const InputEmpty = () => {
  if (
    TextNombre_Comprobante.value.trim() !== '' &&
    TextCodigo_comprobante.value.trim() !== '' &&
    TextValor_comprobante.value.trim() !== '' &&
    TextValueMoneda_comprobante.value !== '' /*||
    TextValueNomenclador_comprobante.value === ''*/
  )
    return true;
  else return false;
};

//Función para comprobar que los campos sean válidos
const InputRegularExpressions = () => {
  if (
    expRegulares.uppercaseAndNumber.test(TextCodigo_comprobante.value.trim()) &&
    expRegulares.TextAndNumber.test(TextNombre_Comprobante.value.trim())
  )
    return true;
  else return false;
};

/* Función para evaluar que los campos hallan sido modificados */
const InputDifferent = () => {
  return !(
    TextNombre_Comprobante.value === TextNombre_Comprobante_copy.value &&
    TextCodigo_comprobante.value === TextCodigo_comprobante_copy.value &&
    TextValor_comprobante.value === TextValor_comprobante_copy.value &&
    TextMoneda_comprobante.value['value'] === TextMoneda_comprobante_copy.value['value']
  );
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
  TextNombre_Comprobante.value = '';
  TextCodigo_comprobante.value = '';
  TextMoneda_comprobante.value = '';
  TextValor_comprobante.value = '';
  TextNomenclador_comprobante.value = '';
  disabledBtnSave.value = UI.disabledClass;
};

/* Variables del dialogo */
const dialog = ref(false);
const backdropFilter = ref<string | undefined>();
const _id = ref('');
const list = UI.dialogBackdrop;

//v-model
const TextCodigo_comprobante = ref<any>('');
const TextNombre_Comprobante = ref<any>('');
const TextNomenclador_comprobante = ref<any>('');
//const TextValueNomenclador_comprobante = ref('')
//const TextDetalles_exento = ref('')
const TextValor_comprobante = ref<any>('');
const TextMoneda_comprobante = ref<any>({});
const TextValueMoneda_comprobante = ref<any>('');
const optionsMoneda = ref<any[]>([]);

//v-model copy
const TextCodigo_comprobante_copy = ref<any>('');
const TextNombre_Comprobante_copy = ref<any>('');
//const TextNomenclador_comprobante_copy = ref('')

//const TextDetalles_exento = ref('')
const TextValor_comprobante_copy = ref<any>('');
const TextMoneda_comprobante_copy = ref<any>({});

/* Referencia del campo key */
const textCodigo_comprobante = ref<any>(null);

/* ("observador") que permite reaccionar a cambios en datos específicos del/los componente/s */
watch(TextMoneda_comprobante, (newVal) => {
  TextValueMoneda_comprobante.value = newVal;
  checkStatusInputs();
});

/* Referencia del botón de enviar datos */
const disabledBtnSave = ref(UI.disabledClass);

/* Método para exponer funciones al componente Padre */
defineExpose({
  getUpDialogEdit,
});
</script>
