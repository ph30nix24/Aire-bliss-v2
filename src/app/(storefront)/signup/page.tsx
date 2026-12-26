import type { Metadata } from "next";
import { RoutePlaceholder } from "@/components/storefront/route-placeholder";
import { ROUTES } from "@/config/site";

export const metadata: Metadata = {
  title: "Create Account",
  description: "Register for an Aire Bliss private client account.",
};

export default function SignupPage() {
  return (
    <RoutePlaceholder
      content={{
        eyebrow: "Private Registry",
        title: "Create Account",
        description:
          "This route is reserved for client account registration. Supabase user onboarding and validation will be implemented in a subsequent phase.",
        phaseNote: "Phase 01 Route Placeholder — Registration Upcoming",
        primaryAction: {
          label: "Sign In",
          href: ROUTES.login,
        },
        secondaryAction: {
          label: "Return to Maison",
          href: ROUTES.home,
        },
      }}
    />
  );
}
