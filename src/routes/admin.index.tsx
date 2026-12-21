import { createFileRoute } from "@tanstack/react-router";
import { Dashboard } from "@/components/jewel/admin";
import { metadata } from "@/lib/metadata";
export const Route = createFileRoute("/admin/")({
  head: () =>
    metadata(
      "Admin Overview — JewelFlow",
      "A professional frontend demo dashboard for the JewelFlow boutique.",
    ),
  component: Dashboard,
});
