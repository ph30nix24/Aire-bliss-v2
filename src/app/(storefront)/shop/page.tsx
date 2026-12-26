import type { Metadata } from "next";
import { RoutePlaceholder } from "@/components/storefront/route-placeholder";

export const metadata: Metadata = {
  title: "Collection",
  description: "Explore the Aire Bliss niche fragrance collection.",
};

export default function ShopPage() {
  return (
    <RoutePlaceholder
      content={{
        eyebrow: "The Collection",
        title: "Fragrance Catalog",
        description:
          "The Aire Bliss olfactory archive and product catalog route is scaffolded and ready for upcoming catalog architecture and database integration.",
        phaseNote: "Phase 01 Route Placeholder — Catalog Integration Upcoming",
      }}
    />
  );
}
