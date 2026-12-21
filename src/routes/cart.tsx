import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { useStore } from "@/components/jewel/store";
import { Empty, PageHeading } from "@/components/jewel/common";
import { CartItems, Summary } from "@/components/jewel/layout";
import { metadata } from "@/lib/metadata";
export const Route = createFileRoute("/cart")({
  head: () =>
    metadata(
      "Your Shopping Bag — JewelFlow",
      "Your thoughtful collection of beautiful jewellery. Review your bag and checkout in our demo.",
    ),
  component: Cart,
});
function Cart() {
  const s = useStore();
  return (
    <>
      <PageHeading
        eyebrow="BEAUTIFUL CHOICES"
        title="Your shopping bag"
        description="A little elegance, coming your way."
      />
      <div className="page-content">
        {s.cart.length ? (
          <div className="cart-page">
            <div>
              <CartItems />
              <Link to="/shop" className="text-link mt-6">
                Continue exploring <ArrowRight size={16} />
              </Link>
            </div>
            <aside className="summary-card">
              <h2>Order summary</h2>
              <Summary />
              <form
                className="coupon-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  const data = new FormData(e.currentTarget);
                  s.applyCoupon(String(data.get("coupon")));
                }}
              >
                <input
                  className="field"
                  name="coupon"
                  aria-label="Discount code"
                  placeholder="Try WELCOME10"
                  required
                />
                <button type="submit">Apply</button>
              </form>
              <Link to="/checkout" className="button">
                Proceed to checkout <ArrowRight size={16} />
              </Link>
              <p className="demo-note">
                <ShoppingBag size={11} className="inline mr-1" />
                Frontend demo · no real charges
              </p>
            </aside>
          </div>
        ) : (
          <Empty
            title="Your bag is waiting for a little beauty"
            description="Find a piece that feels like you. We’ll keep it right here."
          />
        )}
      </div>
    </>
  );
}
