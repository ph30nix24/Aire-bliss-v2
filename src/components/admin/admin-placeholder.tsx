import { LockKeyhole } from "lucide-react";

/**
 * Clean Phase 01 structural placeholder for the Aire Bliss administration workspace.
 */
export function AdminPlaceholder() {
  return (
    <section
      aria-labelledby="admin-placeholder-heading"
      className="space-y-8 border border-ivory/15 bg-charcoal p-8 sm:p-10"
    >
      <div className="flex items-start justify-between gap-4 border-b border-ivory/10 pb-6">
        <div className="space-y-3">
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-gold">
            Administration Console
          </p>
          <h1
            id="admin-placeholder-heading"
            className="font-serif text-3xl font-light tracking-[0.03em] text-pure-white sm:text-4xl"
          >
            Atelier Operations Workspace
          </h1>
        </div>
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-gold/40 text-gold">
          <LockKeyhole className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>

      <p className="max-w-2xl text-sm leading-relaxed text-ivory/80 sm:text-base">
        This route establishes the protected back-office shell for catalog curation,
        inventory control, and order fulfillment. Backend authorization, database
        queries, and administrative workflows will be connected in subsequent phases.
      </p>

      <div className="border-t border-ivory/10 pt-5 text-xs uppercase tracking-[0.18em] text-muted">
        Phase 01 Foundation &mdash; Structure Ready
      </div>
    </section>
  );
}
