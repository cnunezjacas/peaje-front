<template>
  <div class="">
    <q-dialog v-model="dialog" persistent ref="refDialogoAdd" :backdrop-filter="backdropFilter">
      <q-card style="width: 900px; max-width: 80vw">
        <q-card-section class="row items-center text-white q-pb-none text-h6 first-color q-pa-md">
          <span class="icon-text q-mx-sm">
            <q-icon name="note_add" />
          </span>
          <span class="icon-text">{{
            imports.JoinCamelCase(STRINGS.whiteCardKey).toUpperCase()
          }}</span>
        </q-card-section>

        <q-card-section>
          <div class="row flex justify-between">
            <div class="col-5">
              <q-input
                v-model="TextCodigoProducto_TB"
                ref="textCodigoProducto_TB"
                color="blue-8"
                :rules="validaciones_generales.rulesFullTextAndNumber"
                type="text"
                :label="STRINGS.code"
                @keyup="checkStatusInputs"
              />
            </div>

            <div class="col-4">
              <q-input
                v-model="TextBalance"
                color="blue-8"
                :rules="validaciones_generales.rulesExchangeRate"
                type="text"
                :label="STRINGS.balance"
                @keyup="checkStatusInputs"
              />
            </div>

            <div class="col-2">
              <div class="row border-box-radio">
                <div class="col-4 text-center q-mt-md">
                  <p>{{ STRINGS.sam }}:</p>
                </div>

                <div class="col-4 text-center">
                  <q-checkbox
                    v-model="TextSam_TB"
                    keep-color
                    color="green-5"
                    @change="checkStatusInputs"
                  />
                </div>
              </div>
            </div>
          </div>

          <div class="row">
            <div class="col-12 q-mt-md">
              <p>{{ STRINGS.description }}:</p>
              <div class="app-surface-alt">
                <q-input
                  v-model="TextDescripcion_TB"
                  @keyup="checkStatusInputs"
                  class="q-pa-md"
                  color="blue-8"
                  autogrow
                />
              </div>
            </div>
          </div>

          <!-- SECCIÓN DE MONEDAS DINÁMICA -->
          <div class="row q-mt-md">
            <div class="col-12">
              <p class="text-subtitle2 q-mb-sm">Costos en diferentes monedas:</p>

              <div
                v-for="coin in optionsCoins"
                :key="coin.value"
                class="row items-center q-mb-sm q-pa-xs"
                :class="{ 'bg-blue-1 rounded-borders': coin.label === 'CUP' }"
              >
                <div class="col-3 text-weight-bold">
                  {{ coin.label }}
                  <q-badge
                    v-if="coin.label === 'CUP'"
                    color="blue-8"
                    class="q-ml-sm"
                    label="Principal"
                  />
                </div>

                <div class="col-6">
                  <q-input
                    v-model.number="costosPorMoneda[coin.value]"
                    :disable="coin.label !== 'CUP'"
                    type="number"
                    :label="`Costo en ${coin.label}`"
                    color="blue-8"
                    dense
                    @keyup="checkStatusInputs"
                    @update:model-value="calcularOtrasMonedas"
                    :rules="coin.label === 'CUP' ? validaciones_generales.rulesExchangeRate : []"
                    :hint="
                      coin.label !== 'CUP' ? `Tasa: ${coin.tasa}` : 'Ingrese el valor principal'
                    "
                  />
                </div>

                <div class="col-3 text-right text-caption text-grey-7">Tasa: {{ coin.tasa }}</div>
              </div>
            </div>
          </div>
          <!-- FIN SECCIÓN DE MONEDAS -->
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
import { ref, watch, onBeforeMount } from 'vue';
import { STRINGS } from 'src/utils/strings';
import { UI } from 'src/config/ui';
import { expRegulares } from 'src/utils/expresionesRegulares';
import validaciones_generales from 'src/utils/validacionesGenerales';
import imports from 'src/utils/imports';
import { useNotify } from 'src/utils/notify/notify';
import { CatalogoService } from 'src/services/nomenclador/catalogo.service';
import { TarjetaBlancaService } from 'src/services/manage/tarjetaBlanca.service';
import type {
  CostoTarjetaBlancaPayload,
  TarjetaBlancaPayload,
} from 'src/types/tarjetaBlanca';

/* =================================================== */
/*  ===== DECLARACIONES ===== */
/* =================================================== */
const { notify_success, notify_error } = useNotify();

const emit = defineEmits(['ActualizarTabla']);

interface CoinOption {
  label: string;
  value: string;
  tasa: number;
}

// Ref dialogo
const dialog = ref(false);
const list = UI.dialogBackdrop;
const refDialogoAdd = ref<any>(null);
const backdropFilter = ref<string | null>(null);

// Ref Variables
const TextCodigoProducto_TB = ref('');
const TextBalance = ref('');
const TextSam_TB = ref(false);
const TextDescripcion_TB = ref('');

const textCodigoProducto_TB = ref<any>(null);

// Refs para manejo de monedas
const optionsCoins = ref<CoinOption[]>([]);
const costosPorMoneda = ref<Record<string, number>>({}); // { [moneda_id]: valor }

// Ref BtnSave
const disabledBtnSave = ref(UI.disabledClass);

/* =================================================== */
/*  ===== FUNCIONES DE MONEDAS ===== */
/* =================================================== */

/**
 * Carga las monedas disponibles desde el API
 */
const LoadCoins = async () => {
  try {
    const monedas = await CatalogoService.getMonedas();
    optionsCoins.value = monedas.map((moneda) => ({
      label: moneda.siglas,
      value: moneda.id ?? moneda._id ?? '',
      tasa: moneda.tasa,
    }));
  } catch (error) {
    console.error('Error al cargar monedas:', error);
    optionsCoins.value = [];
  }

  // Inicializar el objeto de costos con 0 para cada moneda
  optionsCoins.value.forEach((coin) => {
    costosPorMoneda.value[coin.value] = 0;
  });
};

/**
 *  FUNCIÓN CLAVE: Calcula automáticamente los valores de las otras monedas
 * basado en el valor ingresado en CUP y las tasas de cambio
 *
 * Fórmula: valorOtraMoneda = valorCUP / tasaOtraMoneda
 * (asumiendo que la tasa representa cuántos CUP equivalen a 1 unidad de esa moneda)
 */
const calcularOtrasMonedas = () => {
  // Buscar la moneda CUP
  const cupMoneda = optionsCoins.value.find((c) => c.label === 'CUP');
  if (!cupMoneda) return;

  // Obtener el valor ingresado en CUP
  const valorCUP = parseFloat(String(costosPorMoneda.value[cupMoneda.value])) || 0;

  // Calcular los valores de las otras monedas
  optionsCoins.value.forEach((coin) => {
    if (coin.label !== 'CUP') {
      const tasa = parseFloat(String(coin.tasa)) || 1;
      // Si CUP = 300 y USD tasa = 300, entonces USD = 300/300 = 1
      const valorCalculado = valorCUP / tasa;
      costosPorMoneda.value[coin.value] = parseFloat(valorCalculado.toFixed(4));
    }
  });
};

/**
 * Construye el array de costos para enviar al backend
 * Transforma el objeto {moneda_id: valor} en [{moneda_id, costo}]
 */
const construirCostosArray = (): CostoTarjetaBlancaPayload[] => {
  return Object.entries(costosPorMoneda.value)
    .filter(([, valor]) => valor !== null && valor !== undefined && Number(valor) > 0)
    .map(([moneda_id, costo]) => ({
      moneda_id: moneda_id,
      costo: parseFloat(String(costo)),
    }));
};

/* =================================================== */
/*  ===== FUNCIONES DEL FORMULARIO ===== */
/* =================================================== */

/* función para verificar si un valor existe en la API */
const CheckCode = async () => {
  return await TarjetaBlancaService.existsByCodigo(TextCodigoProducto_TB.value);
};

/**
 * Función de procesado de Datos - Envía al backend
 */
const SendData = async () => {
  if (checkStatusInputs() != UI.disabledClass) {
    if (await CheckCode()) {
      // Mostrar mensaje de error o alertar al usuario
      notify_error(STRINGS.duplicateCode);
      textCodigoProducto_TB.value?.focus();
      return;
    } else {
      const newItem: TarjetaBlancaPayload = {
        codigo: TextCodigoProducto_TB.value, // Mapeado a codigo
        descripcion: TextDescripcion_TB.value,
        balance: parseFloat(TextBalance.value) || 0,
        sam: TextSam_TB.value || false,
        costos: construirCostosArray(),
      };

      try {
        await TarjetaBlancaService.create(newItem);

        notify_success(`${STRINGS.whiteCardTitle} ${STRINGS.successAdd}`);
        emit('ActualizarTabla', true);
        Reset();
        // Emitir evento al padre para refrescar la tabla si aplica
      } catch (error) {
        console.error(`Error al crear ${STRINGS.whiteCardTitle}:`, error);
        notify_error(`${STRINGS.errorAdd} ${STRINGS.whiteCardTitle}`);
      }
    }
  }
};

/**
 * Función que levanta el dialogo
 */
const getUpDialogAdd = () => {
  backdropFilter.value = list;
  dialog.value = true;
};

/**
 * Función para limpiar los campos del dialogo luego del submit
 */
const Reset = () => {
  dialog.value = false;
  TextSam_TB.value = false;
  TextDescripcion_TB.value = '';
  TextCodigoProducto_TB.value = '';
  TextBalance.value = '';
  disabledBtnSave.value = UI.disabledClass;

  // Resetear todos los costos a 0
  Object.keys(costosPorMoneda.value).forEach((key) => {
    costosPorMoneda.value[key] = 0;
  });
};

/**
 * Función para comprobar que los campos no estén vacíos
 */
const InputEmpty = () => {
  const costos = construirCostosArray();

  if (
    TextCodigoProducto_TB.value.trim() !== '' &&
    /* TextDescripcion_TB.value.trim() !== '' && */
    TextBalance.value.trim() !== '' &&
    costos.length !== 0
  )
    return true;
  else return false;
};

/**
 * Función para comprobar que los campos sean válidos
 */
const InputRegularExpressions = () => {
  if (
    expRegulares.TextAndNumber.test(TextCodigoProducto_TB.value) &&
    expRegulares.exchangeRate.test(TextBalance.value.trim())
  )
    return true;
  else return false;
};

/**
 * Función para comprobar los campos y habilitar botón GUARDAR
 */
const checkStatusInputs = () => {
  const isValid = InputEmpty() && InputRegularExpressions();
  disabledBtnSave.value = isValid ? '' : UI.disabledClass;
  return disabledBtnSave.value;
};

/* =================================================== */
/*  ===== CICLO DE VIDA ===== */
/* =================================================== */

onBeforeMount(async () => {
  await LoadCoins();
});

watch(TextSam_TB, () => {
  checkStatusInputs();
});

defineExpose({
  getUpDialogAdd,
});
</script>

<style scoped>
.border-box-radio {
  border: 1px solid var(--app-border-color);
  border-radius: 4px;
  padding: 4px;
}
</style>
