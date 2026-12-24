<template>
  <div class="q-pb-sm">
    <q-toolbar class="app-toolbar shadow-2">
      <q-tabs v-model="tab" shrink bordered>
        <q-tab
          name="tab1"
          :icon="UtilsIcons(STRINGS.add)"
          class="text-xs text-bold"
          @click="onItemClick(STRINGS.add)"
          >{{ STRINGS.add }}</q-tab
        >
        <q-tab name="tab2" :icon="UtilsIcons(STRINGS.edit)" :class="disabledEdit" @click="onItemClick(STRINGS.edit)">{{
          STRINGS.edit
        }}</q-tab>
        <q-tab
          name="tab3"
          :icon="UtilsIcons(STRINGS.delete)"
          :class="disabledDelete"
          @click="onItemClick(STRINGS.delete)"
          >{{ STRINGS.delete }}</q-tab
        >
        <q-tab
          name="tab6"
          :icon="UtilsIcons(STRINGS.export)"
          class="text-xs text-bold"
          @click="onItemClick(STRINGS.export)"
          >{{ STRINGS.export }}</q-tab
        >
        <q-tab
          name="tab7"
          :icon="UtilsIcons(STRINGS.details)"
          :class="disabledDetails"
          @click="onItemClick(STRINGS.details)"
          >{{ STRINGS.details }}</q-tab
        >
        <q-tab
          name="tab8"
          :icon="UtilsIcons(STRINGS.update)"
          :class="disabledUpdate"
          @click="onItemClick(STRINGS.update)"
          >{{ STRINGS.update }}</q-tab
        >
      </q-tabs>

      <q-space></q-space>

      <!-- Input de busqueda -->
      <div class="q-mx-auto">
        <q-input
          color="white"
          input-class="text-white"
          class="search-input-custom"
          v-model="TextSearch"
          label-color="white"
          :label="STRINGS.search"
          style="max-width: 200px"
        >
          <template v-slot:prepend>
            <q-icon name="search" color="white" />
          </template>
          <template v-slot:append>
            <q-icon
              v-if="TextSearch"
              name="cleaning_services"
              class="cursor-pointer"
              @click="resetSearch"
              color="white"
            />
          </template>
        </q-input>
      </div>
      <!-- Input de busqueda -->
    </q-toolbar>
  </div>

  <!-- Contenido del módulo activo según la ruta -->
  <div v-for="item in config.items" :key="item.routeKey" v-show="isActive(item)">
    <component
      :is="item.addComponent"
      :ref="getRefSetter(item.routeKey, 'add')"
      @ActualizarTabla="tableUpdater"
    />

    <component
      v-if="item.updateComponent"
      :is="item.updateComponent"
      :ref="getRefSetter(item.routeKey, 'update')"
      @ActualizarTabla="tableUpdater"
    />

    <component
      v-if="item.tableComponent"
      :is="item.tableComponent"
      :ref="getRefSetter(item.routeKey, 'table')"
      @onSelected="RowSelection"
      @onBlockTabs="BlockTabs"
      :TextSearch="TextSearch"
    />
  </div>

  <!-- Diálogos compartidos por todos los módulos -->
  <DialogDeleteGeneric ref="deleteDialog" @ActualizarTabla="tableUpdater" />
  <DialogDetails ref="detailsDialog" v-model="detailsDialogOpen" @close="onDetailsClose" />
</template>

<script setup lang="ts">
/**
 * @module TabsManager
 * @description Pestañas de acción (Add, Edit, Delete, Export, Details, Update)
 * compartidas por nomencladores, entidades y almacén. Los componentes y el
 * comportamiento de cada módulo se definen en su archivo de configuración.
 */

import { STRINGS } from 'src/utils/strings';
import { UtilsIcons } from 'src/utils/utilsIcons';
import DialogDetails from 'src/components/shared/DialogDetails.vue';
import DialogDeleteGeneric from 'src/components/shared/dialogsDelete/DeleteGeneric.vue';
import { useTabsManager } from 'src/composables/useTabsManager';
import type { TabsGroupConfig } from 'src/types/tabs';

const props = defineProps<{
  config: TabsGroupConfig;
}>();

const {
  tab,
  TextSearch,
  disabledEdit,
  disabledDelete,
  disabledDetails,
  disabledUpdate,
  isActive,
  getRefSetter,
  deleteDialog,
  detailsDialog,
  detailsDialogOpen,
  onDetailsClose,
  BlockTabs,
  RowSelection,
  tableUpdater,
  onItemClick,
  resetSearch,
  EmptySelected,
} = useTabsManager(props.config);

defineExpose({
  EmptySelected,
});
void deleteDialog;
void detailsDialog;
</script>

<style scoped>
/* Usar :deep() para penetrar componentes de Quasar */
.search-input-custom :deep(.q-field__native)::placeholder {
  font-size: 12px !important;
  opacity: 0.6 !important;
}

.search-input-custom :deep(.q-field__label) {
  font-size: 12px !important;
}

.search-input-custom :deep(.q-field__native) {
  font-size: 13px !important;
}
</style>
