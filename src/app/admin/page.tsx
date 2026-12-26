import type { Metadata } from "next";
import { AdminPlaceholder } from "@/components/admin/admin-placeholder";

export const metadata: Metadata = {
  title: "Atelier Admin",
};

export default function AdminPage() {
  return <AdminPlaceholder />;
}
