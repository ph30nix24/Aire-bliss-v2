import Link from "next/link";
import { Container } from "@/components/ui/container";
import { FOOTER_NAV_GROUPS, ROUTES, SITE_CONFIG } from "@/config/site";

/**
 * Editorial storefront footer preserving obsidian/charcoal contrast and concise navigation.
 */
export function SiteFooter() {
  return (
    <footer className="border-t border-ivory/15 bg-charcoal text-ivory">
      <Container size="wide" className="py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="space-y-4 md:col-span-6">
            <Link
              href={ROUTES.home}
              className="inline-block font-serif text-2xl uppercase tracking-[0.28em] text-pure-white hover:text-gold"
            >
              {SITE_CONFIG.name}
            </Link>
            <p className="max-w-md text-sm leading-relaxed text-muted">
              {SITE_CONFIG.description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-6 md:justify-items-end">
            {FOOTER_NAV_GROUPS.map((group) => (
              <div key={group.title} className="space-y-4">
                <h2 className="font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-gold">
                  {group.title}
                </h2>
                <ul className="space-y-2.5">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="text-sm text-ivory/75 hover:text-pure-white"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-ivory/10 pt-8 text-xs tracking-[0.14em] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p className="uppercase">
            {SITE_CONFIG.name} &mdash; {SITE_CONFIG.tagline}
          </p>
          <p>Phase 01 Foundation</p>
        </div>
      </Container>
    </footer>
  );
}
