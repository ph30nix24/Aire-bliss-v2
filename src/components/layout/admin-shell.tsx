import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, LayoutDashboard, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/container";
import { ADMIN_NAV, ROUTES, SITE_CONFIG } from "@/config/site";

export interface AdminShellProps {
  readonly children: ReactNode;
}

/**
 * Dedicated back-office layout shell for Aire Bliss house administration.
 */
export function AdminShell({ children }: AdminShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-obsidian text-pure-white">
      <a
        href="#admin-main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:border focus:border-gold focus:bg-obsidian focus:px-4 focus:py-2 focus:text-xs focus:uppercase focus:tracking-[0.2em] focus:text-gold"
      >
        Skip to admin content
      </a>

      <header className="border-b border-ivory/15 bg-charcoal">
        <Container
          size="wide"
          className="flex h-[var(--header-height)] items-center justify-between gap-4"
        >
          <div className="flex items-center gap-4">
            <Link
              href={ROUTES.admin}
              className="font-serif text-xl uppercase tracking-[0.28em] text-pure-white hover:text-gold"
            >
              {SITE_CONFIG.name}
            </Link>
            <span className="inline-flex items-center gap-1.5 border border-gold/40 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-gold">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Atelier Admin
            </span>
          </div>

          <Link
            href={ROUTES.home}
            className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-ivory/80 hover:text-gold"
          >
            <span>Storefront</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </Container>
      </header>

      <Container
        size="wide"
        className="grid flex-1 grid-cols-1 gap-8 py-10 lg:grid-cols-[15rem_1fr] lg:gap-12"
      >
        <aside aria-label="Admin navigation" className="border-b border-ivory/10 pb-6 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-8">
          <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.24em] text-muted">
            Workspace
          </p>
          <nav>
            <ul className="space-y-1.5">
              {ADMIN_NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="flex items-center gap-2.5 border border-gold/35 bg-charcoal px-3.5 py-2.5 text-xs uppercase tracking-[0.18em] text-ivory hover:border-gold hover:text-pure-white"
                  >
                    <LayoutDashboard
                      className="h-4 w-4 text-gold"
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <main id="admin-main-content" className="min-w-0">
          {children}
        </main>
      </Container>
    </div>
  );
}
