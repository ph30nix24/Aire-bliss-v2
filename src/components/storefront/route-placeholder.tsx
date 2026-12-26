import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { ROUTES } from "@/config/site";
import type { RoutePlaceholderContent } from "@/types";

export interface RoutePlaceholderProps {
  readonly content: RoutePlaceholderContent;
}

/**
 * Reusable editorial placeholder layout for Phase 01 storefront routes.
 */
export function RoutePlaceholder({ content }: RoutePlaceholderProps) {
  return (
    <Section
      spacing="lg"
      surface="obsidian"
      ariaLabelledBy="route-placeholder-heading"
      className="flex flex-1 items-center"
    >
      <Container size="narrow">
        <div className="space-y-8 border border-ivory/15 bg-charcoal p-8 sm:p-12">
          <div className="space-y-4">
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.26em] text-gold">
              {content.eyebrow}
            </p>
            <h1
              id="route-placeholder-heading"
              className="font-serif text-4xl font-light tracking-[0.03em] text-pure-white sm:text-5xl"
            >
              {content.title}
            </h1>
            <p className="text-sm leading-relaxed text-ivory/80 sm:text-base">
              {content.description}
            </p>
          </div>

          <div className="border-t border-ivory/15 pt-6">
            <p className="text-xs uppercase tracking-[0.18em] text-muted">
              {content.phaseNote}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {content.primaryAction ? (
              <ButtonLink href={content.primaryAction.href} variant="primary">
                <span>{content.primaryAction.label}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            ) : (
              <ButtonLink href={ROUTES.home} variant="outline">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Return to Maison</span>
              </ButtonLink>
            )}

            {content.secondaryAction && (
              <ButtonLink href={content.secondaryAction.href} variant="outline">
                {content.secondaryAction.label}
              </ButtonLink>
            )}
          </div>
        </div>
      </Container>
    </Section>
  );
}
