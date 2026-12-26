import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";
import type { SectionSpacing, SurfaceTone } from "@/types";

const SECTION_SPACING_CLASSES: Record<SectionSpacing, string> = {
  sm: "py-[var(--section-space-sm)]",
  md: "py-[var(--section-space-md)]",
  lg: "py-[var(--section-space-lg)]",
};

const SURFACE_TONE_CLASSES: Record<SurfaceTone, string> = {
  obsidian: "bg-obsidian text-pure-white",
  charcoal: "bg-charcoal text-pure-white",
};

export interface SectionProps {
  readonly children: ReactNode;
  readonly spacing?: SectionSpacing;
  readonly surface?: SurfaceTone;
  readonly bordered?: boolean;
  readonly id?: string;
  readonly ariaLabelledBy?: string;
  readonly className?: string;
}

/**
 * Structural page section maintaining vertical rhythm and surface hierarchy.
 */
export function Section({
  children,
  spacing = "md",
  surface = "obsidian",
  bordered = false,
  id,
  ariaLabelledBy,
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={cn(
        SECTION_SPACING_CLASSES[spacing],
        SURFACE_TONE_CLASSES[surface],
        bordered && "border-b border-ivory/15",
        className
      )}
    >
      {children}
    </section>
  );
}
