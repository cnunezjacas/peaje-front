<template>
  <div class="menu-scroll-container" :class="textColorClass">
    <div class="text-uppercase text-xs text-bold scrollable-menu">
      <q-list class="rounded-borders" :class="textColorClass">
        <template v-for="(item, index) in menuItems" :key="item.id || index">
          <!-- 🔥 Renderizar separador -->
          <q-separator
            v-if="item.type === 'separator'"
            class="q-my-md separator-color"
            :class="separatorColorClass"
          />

          <!-- Renderizar item normal -->
          <MenuItems
            :nav-link-on="navLinkOn"
            :colorClass="textColorClass"
            v-else
            :item="item"
            @item-clicked="handleItemClick"
          />
        </template>
      </q-list>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import MenuItems from 'layouts/MenuItems.vue'; // componente recursivo
import type { MenuItem } from 'src/types/menu';

// Props
const props = withDefaults(
  defineProps<{
    menuItems: MenuItem[];
    classColorText?: string;
    navLinkOn?: boolean;
  }>(),
  {
    classColorText: 'text-dark',
    navLinkOn: false,
  },
);

// 🔥 Computed para mapear el prop a clase de Quasar
const textColorClass = computed(() => {
  const map: Record<string, string> = {
    dark: 'text-dark',
    white: 'text-white',
    red: 'text-red',
    blue: 'text-primary',
    green: 'text-green',
    grey: 'text-grey',
  };
  return map[props.classColorText] || props.classColorText || 'text-dark';
});

// 🔥 Color del separador (más sutil)
const separatorColorClass = computed(() => {
  const map: Record<string, string> = {
    'text-white': 'bg-white',
    'text-dark': 'bg-grey-3',
    'text-primary': 'bg-primary',
    'text-green': 'bg-green',
    'text-red': 'bg-red',
  };
  return map[textColorClass.value] || 'bg-grey-3';
});

const emit = defineEmits<{ 'nav-clicked': [item: MenuItem] }>();

// Función para manejar clic en item
// La navegación la decide el padre con el evento `nav-clicked`
const handleItemClick = (item: MenuItem) => {
  emit('nav-clicked', item);
};
</script>
