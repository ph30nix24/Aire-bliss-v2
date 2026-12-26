import type { NavGroup, NavItem } from "@/types";

export const ROUTES = {
  home: "/",
  shop: "/shop",
  login: "/login",
  signup: "/signup",
  admin: "/admin",
} as const;

export const SITE_CONFIG = {
  name: "AIRE BLISS",
  tagline: "Haute Parfumerie & Botanical Extracts",
  description:
    "Aire Bliss is an independent luxury niche fragrance house crafting architectural, small-batch extrait de parfum compositions.",
  locale: "en_US",
} as const;

export const STOREFRONT_PRIMARY_NAV: readonly NavItem[] = [
  { label: "Maison", href: ROUTES.home },
  { label: "Collection", href: ROUTES.shop },
] as const;

export const STOREFRONT_ACCOUNT_NAV: readonly NavItem[] = [
  { label: "Sign In", href: ROUTES.login },
  { label: "Create Account", href: ROUTES.signup },
] as const;

export const STOREFRONT_MOBILE_NAV: readonly NavItem[] = [
  ...STOREFRONT_PRIMARY_NAV,
  ...STOREFRONT_ACCOUNT_NAV,
] as const;

export const FOOTER_NAV_GROUPS: readonly NavGroup[] = [
  {
    title: "The House",
    items: [
      { label: "Maison", href: ROUTES.home },
      { label: "Collection", href: ROUTES.shop },
    ],
  },
  {
    title: "Clientele",
    items: [
      { label: "Sign In", href: ROUTES.login },
      { label: "Create Account", href: ROUTES.signup },
      { label: "Atelier Admin", href: ROUTES.admin },
    ],
  },
] as const;

export const ADMIN_NAV: readonly NavItem[] = [
  {
    label: "Overview",
    href: ROUTES.admin,
    description: "House administration workspace",
  },
] as const;
