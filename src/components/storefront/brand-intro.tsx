import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { ROUTES, SITE_CONFIG } from "@/config/site";

/**
 * Minimal Phase 01 brand introduction for the storefront homepage.
 * Full editorial storefront sections belong to Phase 02.
 */
export function BrandIntro() {
  return (
    <Section
      spacing="lg"
      surface="obsidian"
      ariaLabelledBy="brand-intro-heading"
      className="flex flex-1 items-center"
    >
      <Container size="default">
        <div className="max-w-3xl space-y-8 border-l border-gold/40 pl-6 sm:pl-10">
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-gold">
            {SITE_CONFIG.tagline}
          </p>

          <h1
            id="brand-intro-heading"
            className="font-serif text-5xl font-light leading-[1.06] tracking-[0.04em] text-pure-white sm:text-6xl lg:text-7xl"
          >
            Architecture of Scent,{" "}
            <span className="italic text-ivory">Distilled in Silence.</span>
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-ivory/75 sm:text-lg">
            {SITE_CONFIG.description}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <ButtonLink href={ROUTES.shop} variant="primary" size="lg">
              <span>Enter Collection</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href={ROUTES.login} variant="outline" size="lg">
              Client Account
            </ButtonLink>
          </div>
        </div>
      </Container>
    </Section>
  );
}
