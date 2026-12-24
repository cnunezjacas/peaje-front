<template>
  <q-page>
    <TabsManager :config="ENTITY_TABS" />
  </q-page>
</template>

<script setup lang="ts">
import TabsManager from 'src/pages/manage/tabs/TabsManager.vue';
import { ENTITY_TABS } from 'src/config/entityTabs';
</script>
