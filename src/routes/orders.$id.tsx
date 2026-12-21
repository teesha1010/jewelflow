import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeading, Empty } from "@/components/jewel/common";
import { OrderStatusTracker, OrderCard } from "@/components/jewel/account";
import { useStore } from "@/components/jewel/store";
import { metadata } from "@/lib/metadata";
export const Route = createFileRoute("/orders/$id")({
  head: () =>
    metadata(
      "Order Tracking — JewelFlow",
      "Follow your jewellery order through the demo delivery journey.",
    ),
  component: OrderDetails,
});
function OrderDetails() {
  const { id } = Route.useParams();
  const s = useStore();
  const order = s.orders.find((o) => o.id === id);
  return (
    <>
      <PageHeading
        eyebrow="YOUR BEAUTIFUL DELIVERY"
        title="A little closer, every day"
        description="Track your demo order. No real shipment is created."
      />
      <div className="page-content max-w-4xl">
        {order ? (
          <>
            <Link className="text-link mb-6" to="/account/$section" params={{ section: "orders" }}>
              Back to my orders
            </Link>
            <OrderStatusTracker status={order.status} />
            <OrderCard order={order} />
            <p className="demo-note">
              Estimated demo delivery: 3–5 business days. Order information is illustrative.
            </p>
          </>
        ) : (
          <Empty
            title="We couldn’t find that demo order"
            description="Demo orders created during checkout last for this session. View the sample orders in your account."
          />
        )}
      </div>
    </>
  );
}
