export type RouteHref = `/${string}`;

export interface NavItem {
  readonly label: string;
  readonly href: RouteHref;
  readonly description?: string;
}

export interface NavGroup {
  readonly title: string;
  readonly items: readonly NavItem[];
}

export interface RoutePlaceholderContent {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly phaseNote: string;
  readonly primaryAction?: NavItem;
  readonly secondaryAction?: NavItem;
}

export type ContainerSize = "narrow" | "default" | "wide";

export type SectionSpacing = "sm" | "md" | "lg";

export type SurfaceTone = "obsidian" | "charcoal";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";

export type ButtonSize = "sm" | "md" | "lg";
