import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { useStore } from "@/components/jewel/store";
import { Empty, PageHeading } from "@/components/jewel/common";
import { CartItems, Summary } from "@/components/jewel/layout";
import { isDeliverable } from "@/services/shop";
import { metadata } from "@/lib/metadata";
export const Route = createFileRoute("/checkout")({
  head: () =>
    metadata(
      "Checkout — JewelFlow",
      "Complete your demo jewellery order. No real payment is taken.",
    ),
  component: Checkout,
});
function Checkout() {
  const s = useStore();
  const [payment, setPayment] = useState("online");
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [orderId, setOrderId] = useState("");
  if (orderId)
    return (
      <section className="order-confirmation">
        <CheckCircle2 size={54} strokeWidth={1} />
        <span className="eyebrow">A BEAUTIFUL MOMENT</span>
        <h1>Your little luxuries are on their way.</h1>
        <p>
          Demo order <strong>{orderId}</strong> is confirmed.
          <br />
          No real payment was taken and no order will be shipped.
        </p>
        <Link className="button" to="/account/$section" params={{ section: "orders" }}>
          View your order <ArrowRight size={16} />
        </Link>
        <Link className="text-link" to="/shop">
          Keep exploring
        </Link>
      </section>
    );
  return (
    <>
      <PageHeading
        eyebrow="ONE STEP CLOSER TO BEAUTIFUL"
        title="Make it yours"
        description="This is a demonstration checkout. No real payment will be processed."
      />
      <div className="page-content">
        {s.cart.length ? (
          <div className="checkout-layout">
            <form
              className="checkout-form"
              onSubmit={(e) => {
                e.preventDefault();
                if (!isDeliverable(pin)) {
                  setError("Please enter a valid 6-digit Indian PIN code.");
                  return;
                }
                const data = new FormData(e.currentTarget);
                const name = String(data.get("name") ?? "").trim();
                if (name.length < 2) {
                  setError("Please enter your full name.");
                  return;
                }
                setOrderId(s.placeOrder(name, payment).id);
              }}
            >
              <section>
                <h2>Delivery information</h2>
                <div className="form-grid">
                  {[
                    { name: "name", label: "Full name", type: "text", full: true },
                    { name: "mobile", label: "Mobile number", type: "tel", full: false },
                    { name: "email", label: "Email address", type: "email", full: false },
                    { name: "street", label: "House number & street", type: "text", full: true },
                    { name: "area", label: "Area / locality", type: "text", full: true },
                    { name: "city", label: "City", type: "text", full: false },
                    { name: "state", label: "State", type: "text", full: false },
                  ].map((f) => (
                    <label key={f.name} className={`form-label ${f.full ? "full" : ""}`}>
                      {f.label}
                      <input
                        className="field"
                        name={f.name}
                        type={f.type}
                        required
                        minLength={f.name === "name" ? 2 : undefined}
                        {...(f.name === "mobile"
                          ? {
                              pattern: "[6-9][0-9]{9}",
                              title: "Enter a valid 10-digit Indian mobile number",
                            }
                          : {})}
                      />
                    </label>
                  ))}
                  <label className="form-label">
                    PIN code
                    <input
                      className="field"
                      name="pin"
                      required
                      pattern="[1-9][0-9]{5}"
                      maxLength={6}
                      value={pin}
                      onChange={(e) => setPin(e.target.value)}
                      title="Enter a valid 6-digit Indian PIN code"
                    />
                  </label>
                </div>
                {pin.length === 6 && (
                  <p className="pin-result mt-3" role="status">
                    {isDeliverable(pin)
                      ? "✓ Delivery available · estimated in 3–5 days (demo)"
                      : "Please check your PIN code."}
                  </p>
                )}
              </section>
              <section>
                <h2>Payment method</h2>
                <label className="payment-option">
                  <input
                    type="radio"
                    name="payment"
                    checked={payment === "online"}
                    onChange={() => setPayment("online")}
                  />
                  <span>
                    Online payment
                    <small>Simulated confirmation only. No payment details required.</small>
                  </span>
                </label>
                <label className="payment-option">
                  <input
                    type="radio"
                    name="payment"
                    checked={payment === "cod"}
                    onChange={() => setPayment("cod")}
                  />
                  <span>
                    Cash on delivery<small>Enabled for this demo collection.</small>
                  </span>
                </label>
              </section>
              {error && (
                <p className="text-destructive mb-4" role="alert">
                  {error}
                </p>
              )}
              <button className="button" type="submit">
                Confirm demo order <ArrowRight size={16} />
              </button>
              <p className="demo-note">
                Your delivery information stays in memory only and is cleared on refresh.
              </p>
            </form>
            <aside className="summary-card">
              <h2>Your beautiful choices</h2>
              <CartItems />
              <Summary />
            </aside>
          </div>
        ) : (
          <Empty
            title="Choose a little luxury first"
            description="Your shopping bag is empty. Explore the collection before checking out."
          />
        )}
      </div>
    </>
  );
}
