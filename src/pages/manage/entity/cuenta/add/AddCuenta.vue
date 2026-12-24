<template>
  <div class="">
    <q-dialog
      v-model="dialog"
      persistent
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
            >{{ STRINGS.add.toUpperCase() }} {{ STRINGS.accountKey.toUpperCase() }}</span
          >
        </q-card-section>

        <q-card-section>
          <!-- codigo y nombre -->
          <div class="row flex justify-between">
            <!-- Banco CUC -->
            <div class="col-6">
              <q-input
                v-model="TextTitularCuenta"
                ref="textTitularCuenta"
                color="blue-8"
                type="text"
                :rules="validaciones_generales.rulesOnlyText"
                :label="STRINGS.holder"
                @keyup="checkStatusInputs"
              />
            </div>

            <div class="col-5">
              <q-select
                v-model="TextTipoCuenta"
                ref="textTipoCuenta"
                color="blue-8"
                :options="optionsAccount"
                type="text"
                :rules="validaciones_generales.rulesNoEmpty"
                :label="STRINGS.accountType"
                @keyup="checkStatusInputs"
              />
            </div>

            <div class="col-5">
              <q-select
                v-model="TextBanco"
                ref="textBanco"
                color="blue-8"
                :options="optionsBanco"
                type="text"
                :rules="validaciones_generales.rulesNoEmpty"
                :label="STRINGS.bank"
                @keyup="checkStatusInputs"
              />
            </div>

            <div class="col-5">
              <q-input
                v-model="TextCuenta"
                ref="textCuenta"
                color="blue-8"
                maxlength="19"
                type="text"
                :rules="validaciones_generales.rulesCardOfBank"
                :label="STRINGS.accountNumber"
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
import FormatCardNumberBank from 'src/utils/utilsAxios/entity/formatCardNumberBank';
import { expRegulares } from 'src/utils/expresionesRegulares';
import validaciones_generales from 'src/utils/validacionesGenerales';
import { useNotify } from 'src/utils/notify/notify';
import { CuentaService } from 'src/services/manage/cuenta.service';
import { CatalogoService } from 'src/services/nomenclador/catalogo.service';

/* =================================================== */
/*  ===== DECLARACIONES REF ===== */
/* =================================================== */
const { notify_success, notify_error } = useNotify();

interface SelectOption {
  label: string;
  value: string;
}

/**
 * Carga todos los bancos disponibles para el select
 */
const LoadBank = async () => {
  try {
    const bancos = await CatalogoService.getBancos();
    optionsBanco.value = bancos.map((element) => ({
      label: element.codigo,
      value: element.id ?? element._id ?? '',
    }));
  } catch (error) {
    console.error('Error al cargar bancos:', error);
    optionsBanco.value = [];
  }
};

/**
 * Carga todos los tipos de cuenta disponibles para el select
 */
const LoadTypeAccount = async () => {
  try {
    const tipos = await CatalogoService.getTiposCuenta();
    optionsAccount.value = tipos.map((element) => ({
      label: element.codigo ?? element.nombre,
      value: element.id ?? element._id ?? '',
    }));
  } catch (error) {
    console.error('Error al cargar los tipos de cuenta:', error);
    optionsAccount.value = [];
  }
};

onBeforeMount(() => {
  LoadBank();
  LoadTypeAccount();
});

const emit = defineEmits(['ActualizarTabla']);

/**
 * Verifica si el número de cuenta ya existe para el banco seleccionado
 * @returns {Promise<boolean>} true si existe duplicado, false si está disponible
 */
const CheckAccount = async () => {
  const numero = await FormatCardNumberBank(TextCuenta.value);
  return await CuentaService.existsByNumeroBanco(numero, String(TextBanco.value?.value ?? ''));
};

/**
 * Procesa y envía los datos del formulario al backend para crear una nueva cuenta
 * Valida duplicados antes de enviar y notifica al usuario del resultado
 */
const SendData = async () => {
  if (checkStatusInputs() != UI.disabledClass) {
    if (!(await CheckAccount())) {
      const newItem = {
        titular: TextTitularCuenta.value,
        numero: await FormatCardNumberBank(TextCuenta.value),
        banco_id: String(TextBanco.value?.value ?? ''),
        tipo_id: String(TextTipoCuenta.value?.value ?? ''),
      };

      try {
        await CuentaService.create(newItem);

        // Mostrar alerta positiva de éxito
        notify_success(`${Title.value} ${STRINGS.successAdd}`);
        emit('ActualizarTabla', true);
        Reset();
      } catch (error) {
        // Mostrar alerta de error
        console.error(STRINGS.errorAdd, error);
        notify_error(`${STRINGS.errorAdd} ${Title.value} `);
        dialog.value = true;
      }
      return;
    }

    /* Mostrar alerta de error, por entrar un numero de cuenta ya existente para un banco específico*/
    notify_error(STRINGS.duplicateBankAccount);
    textCuenta.value?.focus();
    return;
  }
};

/**
 * Abre el diálogo de agregar cuenta
 */
const getUpDialogAdd = () => {
  backdropFilter.value = list;
  dialog.value = true;
};

/**
 * Limpia todos los campos del formulario y cierra el diálogo
 */
const Reset = () => {
  dialog.value = false;
  TextTitularCuenta.value = '';
  TextBanco.value = '';
  TextCuenta.value = '';
  TextTipoCuenta.value = '';
};

/**
 * Valida que todos los campos obligatorios no estén vacíos
 * @returns {boolean} true si todos los campos tienen contenido
 */
const InputEmpty = () => {
  if (
    TextTitularCuenta.value.trim() !== '' &&
    TextCuenta.value.trim() !== '' &&
    TextBanco.value !== '' &&
    TextTipoCuenta.value !== ''
  )
    return true;
  else return false;
};

/**
 * Valida que los campos cumplan con las expresiones regulares
 * @returns {boolean} true si titular y número de cuenta son válidos
 */
const InputRegularExpressions = () => {
  if (
    expRegulares.onlyText.test(TextTitularCuenta.value) &&
    expRegulares.cardOfBank.test(TextCuenta.value)
  )
    return true;
  else return false;
};

/**
 * Verifica el estado completo del formulario y habilita/deshabilita el botón guardar
 */
const checkStatusInputs = () => {
  const isValid = InputEmpty() && InputRegularExpressions();
  disabledBtnSave.value = isValid ? '' : UI.disabledClass;
  return disabledBtnSave.value;
};

//ref dialog
const dialog = ref(false);
const list = UI.dialogBackdrop;
const backdropFilter = ref<any>(null);
const Title = ref('Cuenta');

//Variables
const TextBanco = ref<any>('');
const TextTitularCuenta = ref('');
const TextCuenta = ref('');
const TextTipoCuenta = ref<any>('');
const optionsBanco = ref<SelectOption[]>([]);
const optionsAccount = ref<SelectOption[]>([]);

//ref
const textBanco = ref<any>(null);
const textTitularCuenta = ref<any>(null);
const textCuenta = ref<any>(null);
const textTipoCuenta = ref<any>(null);

//ref Btn save
const disabledBtnSave = ref(UI.disabledClass);

watch(TextBanco, () => {
  checkStatusInputs();
});

watch(TextTipoCuenta, () => {
  checkStatusInputs();
});

defineExpose({
  getUpDialogAdd,
});
</script>
