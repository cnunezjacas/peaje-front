<template>
  <q-page>
    <TabsManager :config="STORE_TABS" />
  </q-page>
</template>

<script setup lang="ts">
import TabsManager from 'src/pages/manage/tabs/TabsManager.vue';
import { STORE_TABS } from 'src/config/storeTabs';
</script>
