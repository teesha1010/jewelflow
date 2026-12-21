import { createFileRoute, Outlet } from "@tanstack/react-router";
import { AdminLayout } from "@/components/jewel/admin";
export const Route = createFileRoute("/admin")({
  component: () => (
    <AdminLayout>
      <Outlet />
    </AdminLayout>
  ),
});
