import type { Metadata } from "next";
import { RoutePlaceholder } from "@/components/storefront/route-placeholder";
import { ROUTES } from "@/config/site";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Access your Aire Bliss client account.",
};

export default function LoginPage() {
  return (
    <RoutePlaceholder
      content={{
        eyebrow: "Clientele Access",
        title: "Sign In",
        description:
          "This route is reserved for authenticated client sign-in. Supabase authentication and session handling will be implemented in a subsequent phase.",
        phaseNote: "Phase 01 Route Placeholder — Authentication Upcoming",
        primaryAction: {
          label: "Create Account",
          href: ROUTES.signup,
        },
        secondaryAction: {
          label: "Return to Maison",
          href: ROUTES.home,
        },
      }}
    />
  );
}
