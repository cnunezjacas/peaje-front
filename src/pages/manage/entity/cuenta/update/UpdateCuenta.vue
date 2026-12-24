<template>
  <div class="">
    <q-dialog
      v-model="dialog"
      persistent
      ref="refDialogoAdd"
      :backdrop-filter="backdropFilter"
      content-class="dialog-xl"
      :style="{ '--q-dialog-max-width': '800px' }"
    >
      <q-card class="my-dialog-card">
        <q-card-section class="row items-center text-white q-pb-none text-h6 first-color q-pa-md">
          <span class="icon-text q-mx-sm">
            <q-icon name="edit" />
          </span>
          <span class="icon-text"
            >{{ STRINGS.update.toUpperCase() }} {{ STRINGS.accountKey.toUpperCase() }}</span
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
import { useNotify } from 'src/utils/notify/notify';
import validaciones_generales from 'src/utils/validacionesGenerales';
import { CuentaService } from 'src/services/manage/cuenta.service';
import { CatalogoService } from 'src/services/nomenclador/catalogo.service';
import type { Cuenta } from 'src/types/cuenta';

const { notify_success, notify_error } = useNotify();
const optionsBanco = ref<{ label: string; value: string }[]>([]);
const optionsAccount = ref<{ label: string; value: string }[]>([]);

/* Petición para devolver todos los bancos del sistema */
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

/* Petición para devolver todos los tipos de cuentas del sistema */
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

/* función para verificar si un valor existe en la API */
const CheckAccount = async () => {
  const numero = await FormatCardNumberBank(TextCuenta.value);
  return await CuentaService.existsByNumeroBanco(numero, String(TextBanco.value?.value ?? ''));
};

/* Comprueba que existan cambios y que el código key no sea repetido */
const CheckData = async () => {
  if (checkStatusInputs() != UI.disabledClass) {
    // Solo verificar duplicado si el número de cuenta cambió
    const cuentaCambio = TextCuenta.value !== TextCuenta_copy.value;

    if (InputDifferent() && cuentaCambio) {
      if (await CheckAccount()) {
        // Mostrar mensaje de error o alertar al usuario
        notify_error(STRINGS.duplicateBankAccount);
        return textCuenta.value?.focus();
      } else {
        SendData();
      }
    } else {
      SendData();
    }
  }
};

/* Función de procesado de Datos */
const SendData = async () => {
  const Item = {
    titular: TextTitularCuenta.value,
    numero: await FormatCardNumberBank(TextCuenta.value),
    banco_id: TextBanco.value?.value ? String(TextBanco.value.value) : TextIdBanco.value,
    tipo_id: TextTipoCuenta.value?.value
      ? String(TextTipoCuenta.value.value)
      : TextIdTipoCuenta.value,
  };

  try {
    await CuentaService.update(Textid.value, Item);

    // Mostrar alerta positiva de éxito
    notify_success(`${Title.value} ${STRINGS.successEdit}`);
    emit('ActualizarTabla', true);
    Reset();
  } catch (error) {
    notify_error(`${STRINGS.errorEdit} ${Title.value}`);
    console.error(`${STRINGS.errorEdit} ${Title.value} : ${error}`);
  }
};

/* Función que levanta el diálogo */
const getUpDialogEdit = async (row: Cuenta) => {
  /* Se levanta el diálogo */
  backdropFilter.value = list;
  dialog.value = true;

  const bancoId = row.banco?.id ?? row.banco?._id ?? row.banco_id ?? '';
  const tipoId = row.tipo?.id ?? row.tipo?._id ?? row.tipo_id ?? '';

  // Asignar valores originales
  TextTitularCuenta.value = row.titular;
  TextCuenta.value = row.numero;
  Textid.value = row.id ?? row._id ?? '';

  // Asignar banco como objeto { label, value }
  TextBanco.value = {
    label: row.banco?.codigo,
    value: bancoId,
  };

  // Asignar tipo de cuenta como objeto { label, value }
  TextTipoCuenta.value = {
    label: row.tipo?.codigo,
    value: tipoId,
  };

  // Guardar copias de seguridad (mismos objetos)
  TextTitularCuenta_copy.value = row.titular;
  TextCuenta_copy.value = row.numero;

  TextBanco_copy.value = {
    label: row.banco?.codigo,
    value: bancoId,
  };

  TextTipoCuenta_copy.value = {
    label: row.tipo?.codigo,
    value: tipoId,
  };
};

/* Función para limpiar los campos del diálogo luego del submit */
const Reset = () => {
  dialog.value = false;
  TextTitularCuenta.value = '';
  TextBanco.value = {};
  TextCuenta.value = '';
  TextTipoCuenta.value = {};
  Textid.value = '';

  TextTitularCuenta_copy.value = '';
  TextBanco_copy.value = {};
  TextCuenta_copy.value = '';
  TextTipoCuenta_copy.value = {};
};

/**
 * Valida que todos los campos obligatorios no estén vacíos
 * @returns {boolean} true si todos los campos tienen contenido
 */
const InputEmpty = () => {
  return (
    TextTitularCuenta.value.trim() !== '' &&
    TextCuenta.value.trim() !== '' &&
    TextBanco.value?.value !== undefined &&
    TextTipoCuenta.value?.value !== undefined
  );
};

/**
 * Evalúa si los campos han sido modificados comparando valores actuales con las copias
 * Compara: titular, cuenta, banco (value) y tipo de cuenta (value)
 * @returns {boolean} true si al menos un campo fue modificado
 */
const InputDifferent = () => {
  const titularIgual = TextTitularCuenta.value === TextTitularCuenta_copy.value;
  const cuentaIgual = TextCuenta.value === TextCuenta_copy.value;
  const bancoIgual = TextBanco.value?.value === TextBanco_copy.value?.value;
  const tipoIgual = TextTipoCuenta.value?.value === TextTipoCuenta_copy.value?.value;

  // Retorna true si AL MENOS UN campo es diferente
  return !(titularIgual && cuentaIgual && bancoIgual && tipoIgual);
};

/**
 * Valida que los campos cumplan con las expresiones regulares
 * @returns {boolean} true si todos los campos son válidos
 */
const InputRegularExpressions = () => {
  const titularValido = expRegulares.onlyText.test(TextTitularCuenta.value);
  const cuentaValida = expRegulares.cardOfBank.test(TextCuenta.value);

  return titularValido && cuentaValida;
};

/**
 * Verifica el estado completo del formulario y habilita/deshabilita el botón guardar
 * El botón se habilita solo cuando: campos no vacíos + regex válidas + hay cambios
 */
const checkStatusInputs = () => {
  const isValid = InputEmpty() && InputRegularExpressions() && InputDifferent();
  disabledBtnSave.value = isValid ? '' : UI.disabledClass;
  return disabledBtnSave.value;
};

/* Variables del diálogo */
const dialog = ref(false);
const backdropFilter = ref<any>(null);
const list = UI.dialogBackdrop;
const Title = ref('Cuenta');

// Campos Originales
const TextBanco = ref<any>({});
const TextIdBanco = ref('');
const TextTitularCuenta = ref('');
const TextCuenta = ref('');
const TextIdTipoCuenta = ref('');
const TextTipoCuenta = ref<any>({});
const Textid = ref('');

// Campos Copias (para detectar cambios)
const TextBanco_copy = ref<any>({});
const TextTitularCuenta_copy = ref('');
const TextCuenta_copy = ref('');
const TextTipoCuenta_copy = ref<any>({});

/* Referencia del campo key */
const textCuenta = ref<any>(null);
const textTipoCuenta = ref<any>(null);

/* Referencia del botón de enviar datos */
const disabledBtnSave = ref(UI.disabledClass);

/* Observadores que permiten reaccionar a cambios en datos específicos */
watch(TextBanco, () => {
  checkStatusInputs();
});

watch(TextTipoCuenta, () => {
  checkStatusInputs();
});

/* Método para exponer funciones al componente Padre */
defineExpose({
  getUpDialogEdit,
});
</script>
