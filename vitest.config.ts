import { fileURLToPath } from 'node:url';
import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vitest/config';

const resolvePath = (relative: string): string => fileURLToPath(new URL(relative, import.meta.url));

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      src: resolvePath('./src'),
      utils: resolvePath('./src/utils'),
      composables: resolvePath('./src/composables'),
      layouts: resolvePath('./src/layouts'),
      components: resolvePath('./src/components'),
      viewsManage: resolvePath('./src/pages/manage'),
    },
  },
  test: {
    environment: 'jsdom',
    include: ['src/**/*.spec.ts'],
  },
});
