import type { Metadata } from "next";
import { AdminShell } from "@/components/layout/admin-shell";

export const metadata: Metadata = {
  title: "Atelier Admin",
  description: "Aire Bliss administration console.",
};

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return <AdminShell>{children}</AdminShell>;
}
