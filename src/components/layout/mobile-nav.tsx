"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { STOREFRONT_MOBILE_NAV } from "@/config/site";
import { cn } from "@/lib/utils/cn";

/**
 * Interactive mobile navigation drawer for storefront viewports below `md`.
 */
export function MobileNav() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const isOpen = openPath === pathname;

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenPath(null);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() =>
          setOpenPath((current) => (current === pathname ? null : pathname))
        }
        aria-expanded={isOpen}
        aria-controls="mobile-navigation-panel"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        className="inline-flex h-11 w-11 items-center justify-center border border-ivory/20 text-ivory hover:border-gold hover:text-gold"
      >
        {isOpen ? (
          <X className="h-5 w-5" aria-hidden="true" />
        ) : (
          <Menu className="h-5 w-5" aria-hidden="true" />
        )}
      </button>

      {isOpen && (
        <nav
          id="mobile-navigation-panel"
          aria-label="Mobile storefront navigation"
          className="fixed inset-x-0 top-[var(--header-height)] z-50 border-b border-ivory/15 bg-obsidian/98 px-6 py-8 backdrop-blur-md"
        >
          <ul className="flex flex-col divide-y divide-ivory/10">
            {STOREFRONT_MOBILE_NAV.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpenPath(null)}
                    className={cn(
                      "flex min-h-12 items-center justify-between py-3 text-xs uppercase tracking-[0.22em]",
                      isActive
                        ? "text-gold"
                        : "text-ivory/85 hover:text-pure-white"
                    )}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        className="h-1.5 w-1.5 bg-gold"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </div>
  );
}
