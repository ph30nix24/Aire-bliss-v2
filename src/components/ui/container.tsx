import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";
import type { ContainerSize } from "@/types";

const CONTAINER_SIZE_CLASSES: Record<ContainerSize, string> = {
  narrow: "max-w-[var(--container-narrow)]",
  default: "max-w-[var(--container-max)]",
  wide: "max-w-[var(--container-wide)]",
};

type ContainerElement = "div" | "section" | "header" | "footer" | "main" | "nav";

export interface ContainerProps {
  readonly children: ReactNode;
  readonly size?: ContainerSize;
  readonly as?: ContainerElement;
  readonly className?: string;
}

/**
 * Editorial layout container enforcing consistent horizontal gutters and max-widths.
 */
export function Container({
  children,
  size = "default",
  as: Component = "div",
  className,
}: ContainerProps) {
  return (
    <Component
      className={cn(
        "mx-auto w-full px-6 sm:px-8 lg:px-12",
        CONTAINER_SIZE_CLASSES[size],
        className
      )}
    >
      {children}
    </Component>
  );
}
