import 'vue-router';

declare module 'vue-router' {
  interface RouteMeta {
    requiresAuth?: boolean;
    requiresGuest?: boolean;
    breadcrumb?: string;
    icon?: string;
    roles?: string[];
  }
}
