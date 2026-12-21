import { createFileRoute } from "@tanstack/react-router";
import {
  AdminHeading,
  ProductManager,
  InventoryManager,
  OrderTable,
  CustomerManager,
  CouponManager,
  Reports,
} from "@/components/jewel/admin";
import { useStore } from "@/components/jewel/store";
import { Empty } from "@/components/jewel/common";
import { metadata } from "@/lib/metadata";
export const Route = createFileRoute("/admin/$section")({
  validateSearch: (raw: Record<string, unknown>): { q?: string } =>
    typeof raw["q"] === "string" ? { q: raw["q"] } : {},
  head: ({ params }) =>
    metadata(
      `${params.section.charAt(0).toUpperCase() + params.section.slice(1)} Admin — JewelFlow`,
      "Manage JewelFlow mock catalogue, orders and boutique operations.",
    ),
  component: AdminSection,
});
function AdminSection() {
  const { section } = Route.useParams();
  const { q = "" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const s = useStore();
  const onQuery = (q: string) => navigate({ to: ".", search: { q } });
  if (section === "products") return <ProductManager q={q} onQuery={onQuery} />;
  if (section === "inventory") return <InventoryManager q={q} onQuery={onQuery} />;
  if (section === "customers") return <CustomerManager q={q} onQuery={onQuery} />;
  if (section === "coupons") return <CouponManager />;
  if (section === "reports") return <Reports />;
  if (section === "orders")
    return (
      <>
        <AdminHeading
          title="Every order, a beautiful moment."
          description="Review customer details and update the mock delivery status."
        />
        <div className="admin-toolbar">
          <input
            className="field"
            aria-label="Search orders"
            placeholder="Search order ID or customer…"
            value={q}
            onChange={(e) => onQuery(e.target.value)}
          />
        </div>
        <OrderTable
          editable
          orders={s.orders.filter((o) =>
            `${o.id} ${o.customer}`.toLowerCase().includes(q.toLowerCase()),
          )}
        />
      </>
    );
  return (
    <Empty
      title="This studio page is not here"
      description="Choose a section from the admin navigation."
    />
  );
}
