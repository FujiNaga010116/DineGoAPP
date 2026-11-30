import type { NavTab } from '../actors/common/components/Header';
import type { Role } from '../types';

const TAB_TO_PATH: Record<NavTab, string> = {
  home: '/',
  restaurant: '/restaurant',
  checkout: '/checkout',
  orders: '/orders',
  catering: '/catering',
  'group-order': '/group-order',
  vouchers: '/vouchers',
  'ai-guide': '/ai-guide',
  tracking: '/tracking',
  'customer-profile': '/profile',
  dashboard: '/merchant',
  'merchant-orders': '/merchant/orders',
  'merchant-menu': '/merchant/menu',
  'merchant-vouchers': '/merchant/vouchers',
  'merchant-catering': '/merchant/catering',
  'merchant-analytics': '/merchant/analytics',
  'merchant-kyc': '/merchant/kyc',
  'driver-orders': '/driver/orders',
  'driver-map': '/driver/map',
  'driver-history': '/driver/history',
  'driver-earnings': '/driver/earnings',
  'driver-profile': '/driver/profile',
  'admin-overview': '/admin/overview',
  'admin-merchants': '/admin/merchants',
  'admin-drivers': '/admin/drivers',
  'admin-users': '/admin/users',
  'admin-complaints': '/admin/complaints',
  'admin-reconciliation': '/admin/reconciliation',
  'admin-vouchers': '/admin/vouchers',
  'admin-knowledge': '/admin/knowledge',
  'admin-settings': '/admin/settings',
};

const PATH_TO_TAB: Record<string, NavTab> = Object.fromEntries(
  Object.entries(TAB_TO_PATH).map(([tab, path]) => [path, tab as NavTab]),
);

export interface ParsedRoute {
  tab: NavTab;
  merchantId?: string;
}

/**
 * Checks whether the current user roles are allowed to view a given NavTab.
 */
export function isTabAllowedForRoles(tab: NavTab, roles?: Role[]): boolean {
  if (tab.startsWith('admin-')) return Boolean(roles?.includes('ADMIN'));
  if (tab === 'dashboard' || tab.startsWith('merchant-')) return Boolean(roles?.includes('MERCHANT'));
  if (tab.startsWith('driver-')) return Boolean(roles?.includes('DRIVER'));
  return true;
}

/**
 * Parses a browser pathname (e.g. `/restaurant/m-1`, `/orders`, `/admin/vouchers`)
 * into a DineGo NavTab and optional merchantId, falling back safely if unauthorized or unknown.
 */
export function parseUrlToRoute(
  pathname: string,
  fallbackTab: NavTab,
  roles?: Role[],
): ParsedRoute {
  const clean = (pathname || '/').replace(/\/+$/, '') || '/';

  if (clean.startsWith('/restaurant/')) {
    const merchantId = decodeURIComponent(clean.slice('/restaurant/'.length));
    return { tab: 'restaurant', merchantId: merchantId || undefined };
  }

  const matchedTab = PATH_TO_TAB[clean];
  if (matchedTab && isTabAllowedForRoles(matchedTab, roles)) {
    return { tab: matchedTab };
  }

  return { tab: fallbackTab };
}

/**
 * Builds the canonical URL path for a given NavTab (and optional merchantId).
 */
export function buildPathFromRoute(tab: NavTab, merchantId?: string): string {
  if (tab === 'restaurant' && merchantId) {
    return `/restaurant/${encodeURIComponent(merchantId)}`;
  }
  return TAB_TO_PATH[tab] || '/';
}
