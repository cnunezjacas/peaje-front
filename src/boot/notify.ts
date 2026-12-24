import { Notify } from 'quasar';
import type { App } from 'vue';

export default ({ app }: { app: App }) => {
  app.config.globalProperties.$notify = Notify;
};
