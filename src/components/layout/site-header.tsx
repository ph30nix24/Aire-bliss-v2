import Link from "next/link";
import { Container } from "@/components/ui/container";
import { MobileNav } from "@/components/layout/mobile-nav";
import {
  ROUTES,
  SITE_CONFIG,
  STOREFRONT_ACCOUNT_NAV,
  STOREFRONT_PRIMARY_NAV,
} from "@/config/site";

/**
 * Editorial storefront header with symmetric desktop navigation and mobile drawer.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-ivory/15 bg-obsidian/90 backdrop-blur-md">
      <Container
        size="wide"
        className="grid h-[var(--header-height)] grid-cols-[1fr_auto_1fr] items-center gap-4"
      >
        <div className="flex items-center">
          <MobileNav />
          <nav
            aria-label="Primary storefront navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {STOREFRONT_PRIMARY_NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[11px] font-medium uppercase tracking-[0.22em] text-ivory/80 hover:text-gold"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <Link
          href={ROUTES.home}
          className="font-serif text-xl font-normal uppercase tracking-[0.3em] text-pure-white hover:text-ivory sm:text-2xl"
        >
          {SITE_CONFIG.name}
        </Link>

        <nav
          aria-label="Client account navigation"
          className="flex items-center justify-end gap-7"
        >
          <div className="hidden items-center gap-7 md:flex">
            {STOREFRONT_ACCOUNT_NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[11px] font-medium uppercase tracking-[0.2em] text-ivory/75 hover:text-gold"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <Link
            href={ROUTES.shop}
            className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold hover:text-ivory md:hidden"
          >
            Shop
          </Link>
        </nav>
      </Container>
    </header>
  );
}
