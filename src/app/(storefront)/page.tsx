import type { Metadata } from "next";
import { BrandIntro } from "@/components/storefront/brand-intro";

export const metadata: Metadata = {
  title: "Maison",
};

export default function HomePage() {
  return <BrandIntro />;
}
