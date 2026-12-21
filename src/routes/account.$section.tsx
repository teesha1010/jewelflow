import { createFileRoute } from "@tanstack/react-router";
import { AccountSidebar, Profile, Addresses, OrderCard } from "@/components/jewel/account";
import { PageHeading, Empty } from "@/components/jewel/common";
import { useStore } from "@/components/jewel/store";
import { metadata } from "@/lib/metadata";
export const Route = createFileRoute("/account/$section")({
  head: ({ params }) =>
    metadata(
      `${params.section === "orders" ? "My Orders" : params.section === "addresses" ? "Saved Addresses" : "My Profile"} — JewelFlow`,
      "Your personal JewelFlow demo dashboard.",
    ),
  component: AccountSection,
});
function AccountSection() {
  const { section } = Route.useParams();
  const s = useStore();
  return (
    <>
      <PageHeading
        eyebrow="YOUR PERSONAL LITTLE WORLD"
        title="Hello, beautiful."
        description="Demo customer dashboard · no private account data"
      />
      <div className="page-content account-layout">
        <AccountSidebar />
        <section className="account-panel">
          {section === "profile" ? (
            <Profile />
          ) : section === "addresses" ? (
            <Addresses />
          ) : section === "orders" ? (
            <>
              <h2>Your beautiful moments</h2>
              <p>Your demo orders, all in one place.</p>
              {s.orders.map((o) => (
                <OrderCard order={o} key={o.id} />
              ))}
            </>
          ) : (
            <Empty
              title="This page is taking a little break"
              description="Choose profile, addresses or orders from your dashboard."
            />
          )}
        </section>
      </div>
    </>
  );
}
