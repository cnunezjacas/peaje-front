<template>
  <q-page>
    <TabsManager class="content-page" :config="NOMENCLATOR_TABS" />
  </q-page>
</template>

<script setup lang="ts">
import TabsManager from 'src/pages/manage/tabs/TabsManager.vue';
import { NOMENCLATOR_TABS } from 'src/config/nomenclatorTabs';
</script>
