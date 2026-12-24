<template>
  <div>
    <q-item
      clickable
      :header-inset-level="item.level"
      :content-inset-level="item.level"
      :active="isActiveItem(item)"
      :class="activeClassList"
      :style="indentStyle"
      @click="handleItemClick"
      v-ripple
    >
      <q-item-section avatar>
        <q-icon :name="item.icon" size="20px" />
      </q-item-section>
      <q-item-section>
        <div class="flex justify-between items-center">
          {{ item.label }}
          <!-- Icono de expandir si tiene hijos -->
          <q-icon
            v-if="hasChildren"
            :name="isExpanded ? 'expand_less' : 'expand_more'"
            class="menu-expand-icon"
            @click.stop="toggleExpand"
          />
        </div>
      </q-item-section>
    </q-item>

    <!-- Hijos con animación fluida de altura -->
    <div
      v-if="hasChildren"
      class="menu-children"
      :class="{ 'menu-children--open': isExpanded }"
      :aria-hidden="!isExpanded"
    >
      <div class="menu-children__inner">
        <q-list>
          <MenuItems
            v-for="child in item.children"
            :key="child.id"
            :item="child"
            :nav-link-on="navLinkOn"
            @item-clicked="forwardItemClick"
          />
        </q-list>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import { useRoute } from 'vue-router';
import MenuItems from './MenuItems.vue';
import type { MenuItem } from 'src/types/menu';

const route = useRoute();

const props = withDefaults(
  defineProps<{
    item: MenuItem;
    navLinkOn?: boolean;
  }>(),
  {
    navLinkOn: false,
  },
);

const emit = defineEmits<{ 'item-clicked': [item: MenuItem] }>();

const hasChildren = computed(() => !!props.item.children && props.item.children.length > 0);
const isExpanded = ref(false);

const isActiveItem = (item: MenuItem) => route.path === '/' + item.id;

/** Indica si alguno de los hijos (a cualquier nivel) es la ruta actual. */
const hasActiveChild = (item: MenuItem): boolean =>
  (item.children ?? []).some(
    (child) => (!!child.id && isActiveItem(child)) || hasActiveChild(child),
  );

const activeClassList = computed(() => {
  const isNavLinkOn = props.navLinkOn === true || String(props.navLinkOn) === 'true';

  if (isActiveItem(props.item)) {
    return isNavLinkOn ? 'aside-menu-link' : 'simple-menu-link';
  }

  return isNavLinkOn ? 'aside-menu-item' : 'simple-menu-item';
});

const toggleExpand = () => {
  isExpanded.value = !isExpanded.value;
};

const handleItemClick = () => {
  if (hasChildren.value) {
    toggleExpand();
  }
  emit('item-clicked', props.item);
};

const forwardItemClick = (childItem: MenuItem) => {
  emit('item-clicked', childItem);
};

// Abre el grupo si la ruta activa está dentro; no cierra lo que el usuario abrió.
watch(
  () => route.path,
  () => {
    if (hasChildren.value && hasActiveChild(props.item)) {
      isExpanded.value = true;
    }
  },
  { immediate: true },
);

const indentStyle = computed(() => ({
  paddingLeft: `${(props.item.level || 0) * 15}px`,
}));
</script>

<style scoped>
.menu-expand-icon {
  cursor: pointer;
}

.menu-children {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.22s ease;
}

.menu-children--open {
  grid-template-rows: 1fr;
}

.menu-children__inner {
  min-height: 0;
  overflow: hidden;
  visibility: hidden;
  transition: visibility 0s linear 0.22s;
}

.menu-children--open .menu-children__inner {
  visibility: visible;
  transition-delay: 0s;
}
</style>
