<template>
  <div class="">
    <q-dialog v-model="dialog" persistent :backdrop-filter="backdropFilter">
      <q-card>
        <q-card-section class="row items-center text-white q-pb-none text-h6 first-color q-pa-md">
          <span class="icon-text q-mx-sm">
            <q-icon name="delete" />
          </span>
          <span class="icon-text"
            >{{ STRINGS.delete.toUpperCase() }} - {{ CategoryItemDelete.toUpperCase() }}</span
          >
        </q-card-section>

        <q-card-section>
          <div class="row flex justify-center">
            <div class="col-12 text-center">
              <q-icon name="help" color="blue-8" size="3rem" />
            </div>

            <div class="col-12 text-center q-pt-md">
              <!-- OPTIMIZACIÓN: Como UtilsDelete ya devuelve el texto correcto,
                   ya no necesitamos el fallback a siglasItemDelete -->
              <p>{{ titleContent }} {{ CategoryItemDelete }}: {{ nameItemDelete }} ?</p>
            </div>

            <div class="col-12 text-center no-margin no-padding" v-if="ShowIfChildNodesToDelete">
              <p class="text-red">
                Elementos de otras tablas pueden quedar afectados a causa de esta eliminación.
              </p>
            </div>
          </div>
        </q-card-section>

        <q-card-section>
          <div class="flex justify-between">
            <div class="">
              <q-btn
                icon="check"
                @click="DeleteItem"
                :label="STRINGS.accept"
                color="blue-8"
                :size="UI.buttonSize"
              />
            </div>

            <div class="">
              <q-btn
                flat
                icon="close"
                :label="STRINGS.cancel"
                color="dark"
                :size="UI.buttonSize"
                @click="Reset()"
              />
            </div>
          </div>
        </q-card-section>
      </q-card>
    </q-dialog>
  </div>
</template>

<script setup lang="ts">
//importaciones
import { ref } from 'vue';
import { STRINGS } from 'src/utils/strings';
import { UI } from 'src/config/ui';
import imports from 'src/utils/imports';
import { useNotify } from 'src/utils/notify/notify';
import { UtilsDelete } from 'src/utils/utilsDelete';
import { CatalogoService } from 'src/services/nomenclador/catalogo.service';
import { deleteResource } from 'src/services/manage/deleteResource.service';

/* =================================================== */
/*  ===== DECLARACIONES Y COMPOSABLES ===== */
/* =================================================== */
const { notify_success, notify_error } = useNotify();

const emit = defineEmits<{ ActualizarTabla: [value: boolean] }>();

/**
 * Ejecuta la eliminación del elemento en la base de datos según su categoría
 * Emite el evento 'ActualizarTabla' para refrescar la vista tras la operación
 */
const DeleteItem = async () => {
  try {
    const deleted = await deleteResource(AutenticCategoryItemDelete.value, idDelete.value);

    if (!deleted) {
      notify_error('Módulo no soportado para eliminación');
      return Reset();
    }

    notify_success(STRINGS.successDelete);
    emit('ActualizarTabla', true);
  } catch (error) {
    console.error('Error al eliminar el elemento:', error);
    notify_error(STRINGS.errorDelete);
  }

  Reset();
};

/**
 * Prepara y muestra el diálogo de confirmación de eliminación
 * @param row - Objeto completo de la fila seleccionada en la tabla
 * @param path - Segmentos de la ruta actual
 */
const getUpDialogDelete = async (row: Record<string, any>, path: string[]) => {
  // Extraer ID y segmentos de ruta
  idDelete.value = row.id;
  Ruta.value = path;
  CategoryItemDelete.value = Ruta.value[1] ?? '';
  AutenticCategoryItemDelete.value = Ruta.value[1] ?? '';

  //Se toma el objeto 'row' para cualquier uso en el resto de funciones
  rows.value = row;

  // Usar utilidad para extraer dinámicamente el nombre o siglas a mostrar según la categoría
  nameItemDelete.value = UtilsDelete(CategoryItemDelete.value, row);

  // Formatear el nombre de la categoría para mostrar en el título (ej: 'provincia' -> 'Provincia')
  CategoryItemDelete.value = imports.JoinCamelCase(CategoryItemDelete.value);

  // Determinar artículo femenino o masculino para la pregunta de confirmación
  const gestFemale = imports.getGestFemale();
  titleContent.value = gestFemale.includes(CategoryItemDelete.value.toUpperCase())
    ? STRINGS.deleteConfirmFeminine
    : STRINGS.deleteConfirmMasculine;

  // Buscar elementos hijos relacionados que podrían verse afectados
  ShowIfChildNodesToDelete.value = await SearchChildNodesToDelete();

  // Mostrar el diálogo
  backdropFilter.value = list;
  dialog.value = true;
};

/**
 * Busca elementos hijos relacionados con el elemento a eliminar
 * Advierte al usuario sobre posibles eliminaciones en cascada
 */
const SearchChildNodesToDelete = async (): Promise<boolean> => {
  switch (AutenticCategoryItemDelete.value) {
    //Caso Provincia
    case STRINGS.provinceKey: {
      try {
        const municipios = await CatalogoService.getMunicipios(idDelete.value);
        elementChildrenDelete.value = municipios.length !== 0;
      } catch (error) {
        console.error('Error al cargar municipios:', error);
        notify_error(STRINGS.tablesLoadError);
        elementChildrenDelete.value = false;
      }
      return elementChildrenDelete.value;
    }
    // TODO: Agregar casos para otras entidades que tengan relaciones (ej: Banco -> Cuentas)
    default:
      return false;
  }
};

/**
 * Cierra el diálogo y limpia el estado
 */
const Reset = () => {
  dialog.value = false;
};

/* =================================================== */
/*  ===== VARIABLES REACTIVAS (REFS) ===== */
/* =================================================== */

/* Referencias del dialogo */
const list = UI.dialogBackdrop;
const dialog = ref(false);
const backdropFilter = ref<string | undefined>();

/* v-model */
const nameItemDelete = ref('');
const idDelete = ref('');
const Ruta = ref<string[]>([]);
const titleContent = ref('');
const CategoryItemDelete = ref('');
const AutenticCategoryItemDelete = ref('');
const elementChildrenDelete = ref(false);
const rows = ref<Record<string, any>>({});
const ShowIfChildNodesToDelete = ref(false);

/* Método para exponer funciones al componente Padre */
defineExpose({
  getUpDialogDelete,
});
</script>
