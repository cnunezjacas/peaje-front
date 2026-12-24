import type { RouteRecordRaw } from 'vue-router';
import { STRINGS } from 'src/utils/strings';
import { UtilsIcons } from 'src/utils/utilsIcons';
import type { MenuItem } from 'src/types/menu';
import type { NavigationNode } from 'src/types/navigation';
import { hasAnyRole, type RoleList } from 'src/utils/permissions';

/**
 * Configuración única de navegación.
 * De aquí salen el menú (drawer/dropdown) y las rutas de los módulos de gestión.
 * Los iconos salen de `src/utils/utilsIcons.ts`.
 * Para añadir un módulo: agrega un nodo con `id`, `label`, `icon` y `view`.
 */
export const NAVIGATION: NavigationNode[] = [
  {
    id: STRINGS.nomenclatorGroupKey,
    label: STRINGS.nomenclator,
    icon: UtilsIcons(STRINGS.nomenclatorGroupKey),
    children: [
      {
        label: STRINGS.components,
        icon: UtilsIcons(STRINGS.components),
        children: [
          {
            id: STRINGS.provinceKey,
            label: STRINGS.province,
            icon: UtilsIcons(STRINGS.provinceKey),
            view: 'nomenclator',
          },
          {
            id: STRINGS.municipalityKey,
            label: STRINGS.municipality,
            icon: UtilsIcons(STRINGS.municipalityKey),
            view: 'nomenclator',
          },
          {
            id: STRINGS.organismKey,
            label: STRINGS.organismKey,
            icon: UtilsIcons(STRINGS.organismKey),
            view: 'nomenclator',
          },
          {
            id: STRINGS.bankGroupKey,
            label: STRINGS.bankManagement,
            icon: UtilsIcons(STRINGS.bankGroupKey),
            children: [
              {
                id: STRINGS.accountTypeKey,
                label: STRINGS.accountTypeKey,
                icon: UtilsIcons(STRINGS.accountTypeKey),
                view: 'nomenclator',
                breadcrumb: 'Tipo de Cuenta',
              },
              {
                id: STRINGS.bankKey,
                label: STRINGS.bankKey,
                icon: UtilsIcons(STRINGS.bankKey),
                view: 'nomenclator',
              },
            ],
          },
          {
            id: STRINGS.currencyKey,
            label: STRINGS.currency.toLowerCase(),
            icon: UtilsIcons(STRINGS.currencyKey),
            view: 'nomenclator',
          },
          {
            id: STRINGS.vehicleKey,
            label: STRINGS.vehicleKey,
            icon: UtilsIcons(STRINGS.vehicleKey),
            view: 'nomenclator',
          },
          {
            id: STRINGS.exemptKey,
            label: STRINGS.exempt.toLowerCase(),
            icon: UtilsIcons(STRINGS.exemptKey),
            view: 'nomenclator',
          },
          {
            id: STRINGS.voucherKey,
            label: STRINGS.voucher.toLowerCase(),
            icon: UtilsIcons(STRINGS.voucherKey),
            view: 'nomenclator',
          },
          {
            id: STRINGS.paymentMethodKey,
            label: STRINGS.paymentMethodText,
            icon: UtilsIcons(STRINGS.paymentMethodKey),
            view: 'nomenclator',
            breadcrumb: 'Forma de Pago',
          },
        ],
      },
      {
        label: STRINGS.reports,
        icon: UtilsIcons(STRINGS.reports),
      },
    ],
  },
  {
    id: STRINGS.entityGroupKey,
    label: STRINGS.entity,
    icon: UtilsIcons(STRINGS.entityGroupKey),
    children: [
      {
        label: STRINGS.components,
        icon: UtilsIcons(STRINGS.components),
        children: [
          {
            id: STRINGS.accountKey,
            label: STRINGS.account.toLowerCase(),
            icon: UtilsIcons(STRINGS.accountKey),
            view: 'entity',
          },
          {
            id: STRINGS.stationKey,
            label: STRINGS.station,
            icon: UtilsIcons(STRINGS.stationKey),
            view: 'entity',
            breadcrumb: STRINGS.stationKey,
          },
          {
            id: STRINGS.workAreaKey,
            label: STRINGS.workAreaTitle,
            icon: UtilsIcons(STRINGS.workAreaKey),
            view: 'entity',
            breadcrumb: 'Áreas de Trabajo',
          },
          {
            id: STRINGS.pointOfSaleKey,
            label: STRINGS.pointOfSaleTitle,
            icon: UtilsIcons(STRINGS.pointOfSaleKey),
            view: 'entity',
            breadcrumb: 'Puntos de Venta',
          },
          {
            id: STRINGS.terminalKey,
            label: STRINGS.terminalTitle,
            icon: UtilsIcons(STRINGS.terminalKey),
            view: 'entity',
            breadcrumb: STRINGS.terminalKey,
          },
          {
            id: STRINGS.operatorKey,
            label: STRINGS.operatorTitle,
            icon: UtilsIcons(STRINGS.operatorKey),
            view: 'entity',
            breadcrumb: STRINGS.operatorKey,
          },
          {
            id: STRINGS.clientKey,
            label: STRINGS.clientTitle,
            icon: UtilsIcons(STRINGS.clientKey),
            view: 'entity',
            breadcrumb: STRINGS.clientKey,
          },
          {
            id: STRINGS.processorKey,
            label: STRINGS.processorTitle,
            icon: UtilsIcons(STRINGS.processorKey),
            view: 'entity',
            breadcrumb: STRINGS.processorKey,
          },
        ],
      },
      {
        label: STRINGS.reports,
        icon: UtilsIcons(STRINGS.reports),
      },
    ],
  },
  {
    id: STRINGS.storeGroupKey,
    label: STRINGS.store,
    icon: UtilsIcons(STRINGS.storeGroupKey),
    children: [
      {
        label: STRINGS.components,
        icon: UtilsIcons(STRINGS.components),
        children: [
          {
            id: STRINGS.whiteCardKey,
            label: STRINGS.whiteCardTitle,
            icon: UtilsIcons(STRINGS.whiteCardKey),
            view: 'store',
          },
          {
            id: STRINGS.producedCardKey,
            label: STRINGS.producedCardTitle,
            icon: UtilsIcons(STRINGS.producedCardKey),
            view: 'store',
          },
          {
            id: STRINGS.supplierKey,
            label: STRINGS.supplier,
            icon: UtilsIcons(STRINGS.supplierKey),
            view: 'store',
          },
          {
            id: STRINGS.whiteCardReceptionKey,
            label: STRINGS.whiteCardReceptionTitle,
            icon: UtilsIcons(STRINGS.whiteCardReceptionKey),
            view: 'store',
          },
        ],
      },
      {
        label: STRINGS.reports,
        icon: UtilsIcons(STRINGS.reports),
      },
    ],
  },
  { type: 'separator', id: 'separator-1' },
  {
    id: 'orden_de_trabajo',
    label: 'Orden de Trabajo',
    icon: UtilsIcons('orden_de_trabajo'),
  },
  { id: 'tarjeta', label: 'Tarjeta', icon: UtilsIcons('tarjeta') },
  { id: 'transaccion', label: 'Transacción', icon: UtilsIcons('transaccion') },
  {
    id: 'facturación',
    label: 'Facturación',
    icon: UtilsIcons('facturación'),
  },
  {
    id: 'contabilizacion',
    label: 'Contabilización',
    icon: UtilsIcons('contabilizacion'),
  },
  { id: 'colecta', label: 'Colecta', icon: UtilsIcons('colecta') },
  {
    label: STRINGS.report,
    icon: UtilsIcons(STRINGS.report),
  },
];

const filterMenuNodes = (nodes: NavigationNode[], roles: RoleList): NavigationNode[] =>
  nodes.flatMap((node) => {
    if (node.type === 'separator') return [node];
    if (!hasAnyRole(node.roles, roles)) return [];
    if (!node.children?.length) return [node];

    const children = filterMenuNodes(node.children, roles);
    return children.length ? [{ ...node, children }] : [];
  });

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

/** Menú jerárquico listo para el drawer y el dropdown de gestión, filtrado por rol. */
export const getMenuItems = (roles?: RoleList): MenuItem[] =>
  buildMenuItems(filterMenuNodes(NAVIGATION, roles));

const createModuleRoute = (node: NavigationNode): RouteRecordRaw | null => {
  if (!node.id || !node.view) return null;

  const base = {
    path: node.id,
    name: node.id,
    meta: {
      breadcrumb: node.breadcrumb ?? node.label ?? node.id,
      icon: node.icon ?? 'post_add',
      requiresAuth: true,
      ...(node.roles?.length ? { roles: node.roles } : {}),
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
