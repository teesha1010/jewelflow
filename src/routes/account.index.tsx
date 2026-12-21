import { createFileRoute, Link } from "@tanstack/react-router";
import { useStore } from "@/components/jewel/store";
import { DemoLogin } from "@/components/jewel/account";
import { PageHeading } from "@/components/jewel/common";
import { metadata } from "@/lib/metadata";
export const Route = createFileRoute("/account/")({
  head: () =>
    metadata(
      "Your Account — JewelFlow",
      "Explore your mock customer profile, orders and saved addresses.",
    ),
  component: Account,
});
function Account() {
  const s = useStore();
  return (
    <>
      <PageHeading
        eyebrow="YOUR JEWELFLOW"
        title="Your little world"
        description="A personal place for all your beautiful moments."
      />
      {s.user ? (
        <div className="empty-state">
          <h2>Lovely to see you, {s.user}.</h2>
          <p>Your demo account is ready.</p>
          <Link className="button" to="/account/$section" params={{ section: "profile" }}>
            Visit your dashboard
          </Link>
          <Link className="text-link" to="/account/$section" params={{ section: "orders" }}>
            View your orders
          </Link>
        </div>
      ) : (
        <DemoLogin />
      )}
    </>
  );
}
