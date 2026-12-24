import type { RouteRecordRaw } from 'vue-router';
import { STRINGS } from 'src/utils/strings';
import type { MenuItem } from 'src/types/menu';
import type { NavigationNode } from 'src/types/navigation';

/**
 * Configuración única de navegación.
 * De aquí salen el menú (drawer/dropdown) y las rutas de los módulos de gestión.
 * Para añadir un módulo: agrega un nodo con `id`, `label`, `icon` y `view`.
 */
export const NAVIGATION: NavigationNode[] = [
  {
    id: STRINGS.nomenclatorGroupKey,
    label: STRINGS.nomenclator,
    icon: 'bi-boxes',
    children: [
      {
        label: STRINGS.components,
        icon: 'bi-box',
        children: [
          {
            id: STRINGS.provinceKey,
            label: STRINGS.province,
            icon: 'bi-geo-alt-fill',
            view: 'nomenclator',
          },
          {
            id: STRINGS.municipalityKey,
            label: STRINGS.municipality,
            icon: 'bi-geo-alt',
            view: 'nomenclator',
          },
          {
            id: STRINGS.organismKey,
            label: STRINGS.organismKey,
            icon: 'bi-building',
            view: 'nomenclator',
          },
          {
            id: STRINGS.bankGroupKey,
            label: STRINGS.bankManagement,
            icon: 'folder',
            children: [
              {
                id: STRINGS.accountTypeKey,
                label: STRINGS.accountTypeKey,
                icon: 'bi-credit-card',
                view: 'nomenclator',
                breadcrumb: 'Tipo de Cuenta',
              },
              {
                id: STRINGS.bankKey,
                label: STRINGS.bankKey,
                icon: 'bi-bank',
                view: 'nomenclator',
              },
            ],
          },
          {
            id: STRINGS.currencyKey,
            label: STRINGS.currency.toLowerCase(),
            icon: 'bi-coin',
            view: 'nomenclator',
          },
          {
            id: STRINGS.vehicleKey,
            label: STRINGS.vehicleKey,
            icon: 'bi-car-front',
            view: 'nomenclator',
          },
          {
            id: STRINGS.exemptKey,
            label: STRINGS.exempt.toLowerCase(),
            icon: 'bi-collection',
            view: 'nomenclator',
          },
          {
            id: STRINGS.voucherKey,
            label: STRINGS.voucher.toLowerCase(),
            icon: 'bi-receipt-cutoff',
            view: 'nomenclator',
          },
          {
            id: STRINGS.paymentMethodKey,
            label: STRINGS.paymentMethodText,
            icon: 'bi-cash-coin',
            view: 'nomenclator',
            breadcrumb: 'Forma de Pago',
          },
        ],
      },
      {
        label: STRINGS.reports,
        icon: 'bi-file-earmark-pdf',
      },
    ],
  },
  {
    id: STRINGS.entityGroupKey,
    label: STRINGS.entity,
    icon: 'bi-house-gear',
    children: [
      {
        label: STRINGS.components,
        icon: 'bi-box',
        children: [
          {
            id: STRINGS.accountKey,
            label: STRINGS.account.toLowerCase(),
            icon: 'bi-person-lines-fill',
            view: 'entity',
          },
          {
            id: STRINGS.stationKey,
            label: STRINGS.station,
            icon: 'bi-cloud-sun',
            view: 'entity',
            breadcrumb: STRINGS.stationKey,
          },
          {
            id: STRINGS.workAreaKey,
            label: STRINGS.workAreaTitle,
            icon: 'bi-cone-striped',
            view: 'entity',
            breadcrumb: 'Áreas de Trabajo',
          },
          {
            id: STRINGS.pointOfSaleKey,
            label: STRINGS.pointOfSaleTitle,
            icon: 'bi-shop-window',
            view: 'entity',
            breadcrumb: 'Puntos de Venta',
          },
          {
            id: STRINGS.terminalKey,
            label: STRINGS.terminalTitle,
            icon: 'bi-buildings',
            view: 'entity',
            breadcrumb: STRINGS.terminalKey,
          },
          {
            id: STRINGS.operatorKey,
            label: STRINGS.operatorTitle,
            icon: 'bi-person-video3',
            view: 'entity',
            breadcrumb: STRINGS.operatorKey,
          },
          {
            id: STRINGS.clientKey,
            label: STRINGS.clientTitle,
            icon: 'bi-people-fill',
            view: 'entity',
            breadcrumb: STRINGS.clientKey,
          },
          {
            id: STRINGS.processorKey,
            label: STRINGS.processorTitle,
            icon: 'bi-person-raised-hand',
            view: 'entity',
            breadcrumb: STRINGS.processorKey,
          },
        ],
      },
      {
        label: STRINGS.reports,
        icon: 'bi-file-earmark-pdf',
      },
    ],
  },
  {
    id: STRINGS.storeGroupKey,
    label: STRINGS.store,
    icon: 'bi-shop',
    children: [
      {
        label: STRINGS.components,
        icon: 'bi-box',
        children: [
          {
            id: STRINGS.whiteCardKey,
            label: STRINGS.whiteCardTitle,
            icon: 'bi-credit-card-2-front',
            view: 'store',
          },
          {
            id: STRINGS.producedCardKey,
            label: STRINGS.producedCardTitle,
            icon: 'bi-card-heading',
            view: 'store',
          },
          {
            id: STRINGS.supplierKey,
            label: STRINGS.supplier,
            icon: 'add_business',
            view: 'store',
          },
          {
            id: STRINGS.whiteCardReceptionKey,
            label: STRINGS.whiteCardReceptionTitle,
            icon: 'bi-postcard',
            view: 'store',
          },
        ],
      },
      {
        label: STRINGS.reports,
        icon: 'bi-file-earmark-pdf',
      },
    ],
  },
  { type: 'separator', id: 'separator-1' },
  { id: 'orden_de_trabajo', label: 'Orden de Trabajo', icon: 'bi-card-checklist' },
  { id: 'tarjeta', label: 'Tarjeta', icon: 'bi-card-heading' },
  { id: 'transaccion', label: 'Transacción', icon: 'bi-minecart-loaded' },
  { id: 'facturación', label: 'Facturación', icon: 'bi-currency-exchange' },
  { id: 'contabilizacion', label: 'Contabilización', icon: 'bi-ui-checks' },
  { id: 'colecta', label: 'Colecta', icon: 'bi-safe' },
  {
    label: STRINGS.report,
    icon: 'bi-file-earmark-pdf',
  },
];

const buildMenuItems = (
  nodes: NavigationNode[],
  level = 1,
  parentId?: string,
): MenuItem[] =>
  nodes.map((node) => {
    if (node.type === 'separator') {
      return { type: 'separator', id: node.id };
    }

    const item: MenuItem = {
      id: node.id,
      idPadre: parentId,
      label: node.label,
      icon: node.icon,
      level,
    };

    if (node.children?.length) {
      item.children = buildMenuItems(node.children, level + 1, node.id);
    }

    return item;
  });

/** Menú jerárquico listo para el drawer y el dropdown de gestión. */
export const getMenuItems = (): MenuItem[] => buildMenuItems(NAVIGATION);

const createModuleRoute = (node: NavigationNode): RouteRecordRaw | null => {
  if (!node.id || !node.view) return null;

  const base = {
    path: node.id,
    name: node.id,
    meta: {
      breadcrumb: node.breadcrumb ?? node.label ?? node.id,
      icon: 'post_add',
      requiresAuth: true,
    },
  };

  switch (node.view) {
    case 'nomenclator':
      return {
        ...base,
        component: () => import('pages/manage/nomenclator/view/ContentPage.vue'),
      };
    case 'entity':
      return {
        ...base,
        component: () => import('pages/manage/entity/view/ContentPage.vue'),
      };
    case 'store':
      return {
        ...base,
        component: () => import('pages/manage/store/view/ContentPage.vue'),
      };
    default:
      return null;
  }
};

const collectModuleRoutes = (nodes: NavigationNode[]): RouteRecordRaw[] => {
  const routes: RouteRecordRaw[] = [];

  for (const node of nodes) {
    const route = createModuleRoute(node);
    if (route) routes.push(route);
    if (node.children?.length) routes.push(...collectModuleRoutes(node.children));
  }

  return routes;
};

/** Rutas hijas de MainLayout generadas desde la configuración de navegación. */
export const getModuleRoutes = (): RouteRecordRaw[] => collectModuleRoutes(NAVIGATION);
