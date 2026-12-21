import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Check, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { orderSteps, type Order } from "@/data/products";
import { formatPrice } from "@/services/shop";
import { useStore } from "./store";
export function DemoLogin({ mode = "login" }: { mode?: "login" | "register" | "forgot" }) {
  const s = useStore();
  const [done, setDone] = useState(false);
  if (done && mode === "forgot")
    return (
      <div className="login-card">
        <h2>A fresh start</h2>
        <p>
          A password reset confirmation would be sent here in the connected app. This demo sends no
          emails.
        </p>
        <Link className="text-link" to="/account">
          Back to sign in
        </Link>
      </div>
    );
  return (
    <form
      className="login-card"
      onSubmit={(e) => {
        e.preventDefault();
        if (mode === "forgot") {
          setDone(true);
          return;
        }
        const data = new FormData(e.currentTarget);
        s.setUser(mode === "register" ? String(data.get("name")) : "Ananya");
        toast.success("Welcome to your demo account.");
      }}
    >
      <span className="eyebrow">YOUR PERSONAL LITTLE WORLD</span>
      <h2>
        {mode === "register"
          ? "Begin something beautiful"
          : mode === "forgot"
            ? "Forgot your password?"
            : "Welcome back"}
      </h2>
      <p>
        {mode === "forgot"
          ? "Enter your email to see the reset confirmation."
          : "This is a mock account. Please use made-up details, not your real password."}
      </p>
      {mode === "register" && (
        <label className="form-label">
          Full name
          <input className="field" required name="name" minLength={2} />
        </label>
      )}
      <label className="form-label">
        Email address
        <input className="field" required type="email" name="email" placeholder="you@example.com" />
      </label>
      {mode !== "forgot" && (
        <label className="form-label">
          Demo password
          <input
            className="field"
            required
            type="password"
            minLength={6}
            autoComplete="off"
            placeholder="Any 6+ characters"
          />
        </label>
      )}
      <button className="button">
        {mode === "register"
          ? "Create demo account"
          : mode === "forgot"
            ? "Show reset confirmation"
            : "Sign in to demo"}{" "}
        <ArrowRight size={16} />
      </button>
      {mode === "login" ? (
        <>
          <Link className="text-link" to="/forgot-password">
            Forgot password?
          </Link>
          <Link className="text-link" to="/register">
            New to JewelFlow? Create an account
          </Link>
        </>
      ) : (
        <Link className="text-link" to="/account">
          Back to sign in
        </Link>
      )}
      <p className="demo-note">No real authentication. Passwords are never saved.</p>
    </form>
  );
}
export function AccountSidebar() {
  const s = useStore();
  return (
    <aside className="account-sidebar">
      <h3>Hello, {s.user || "jewellery lover"}.</h3>
      <nav>
        {[
          { label: "My profile", section: "profile" },
          { label: "Saved addresses", section: "addresses" },
          { label: "My orders", section: "orders" },
        ].map((o) => (
          <Link
            key={o.section}
            to="/account/$section"
            params={{ section: o.section }}
            activeProps={{ className: "active" }}
          >
            {o.label}
          </Link>
        ))}
        <Link to="/wishlist">My wishlist</Link>
        <button
          onClick={() => {
            s.setUser("");
            toast.info("You have left your demo account.");
          }}
        >
          Sign out of demo
        </button>
      </nav>
    </aside>
  );
}
export function OrderStatusTracker({ status }: { status: string }) {
  const index = orderSteps.indexOf(status);
  return (
    <div className="tracker" aria-label="Order progress">
      {orderSteps.map((step, i) => (
        <div className={`tracker-step ${i <= index ? "done" : ""}`} key={step}>
          <span>{i <= index ? <Check size={12} /> : i + 1}</span>
          {step}
        </div>
      ))}
    </div>
  );
}
export function OrderCard({ order }: { order: Order }) {
  const s = useStore();
  return (
    <article className="order-card">
      <div className="order-card-header">
        <div>
          <h3>{order.id}</h3>
          <small>
            {order.date} · {order.payment}
          </small>
        </div>
        <span className="status-pill">{order.status}</span>
      </div>
      {order.items.map((item) => {
        const p = s.products.find((p) => p.id === item.id);
        return p ? (
          <div className="order-mini-items" key={item.id}>
            <img src={p.image} alt={p.name} />
            <span>
              {p.name}
              <br />
              <small>Quantity: {item.quantity}</small>
            </span>
          </div>
        ) : null;
      })}
      <div className="order-card-footer">
        <strong>{formatPrice(order.total)}</strong>
        <Link className="button outline" to="/orders/$id" params={{ id: order.id }}>
          Track order <ArrowRight size={14} />
        </Link>
      </div>
    </article>
  );
}
export function Profile() {
  const s = useStore();
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        s.setUser(String(data.get("name")));
        toast.success("Your demo profile has been updated for this session.");
      }}
    >
      <h2>Your profile</h2>
      <p>A little space that’s entirely yours. Use made-up details for this demo.</p>
      <div className="form-grid">
        <label className="form-label">
          Full name
          <input
            className="field"
            name="name"
            defaultValue={s.user || "Ananya Sharma"}
            required
            minLength={2}
          />
        </label>
        <label className="form-label">
          Email address
          <input className="field" defaultValue="ananya@example.com" required type="email" />
        </label>
        <label className="form-label">
          Mobile number
          <input className="field" defaultValue="9876543210" pattern="[6-9][0-9]{9}" required />
        </label>
      </div>
      <button className="button mt-6">Save demo profile</button>
    </form>
  );
}
export function Addresses() {
  const [addresses, setAddresses] = useState([
    { id: 1, name: "Home", address: "24, Garden View, Bandra West, Mumbai, Maharashtra · 400050" },
  ]);
  const [editing, setEditing] = useState(false);
  return (
    <>
      <h2>Saved addresses</h2>
      <p>Sample addresses for your demo account. Changes last for this session only.</p>
      {addresses.map((a) => (
        <div className="order-card" key={a.id}>
          <h3 className="text-2xl mb-3">{a.name}</h3>
          <p>{a.address}</p>
          <button
            className="table-action"
            onClick={() => {
              setAddresses((prev) => prev.filter((x) => x.id !== a.id));
              toast.success("Demo address removed.");
            }}
          >
            Remove address
          </button>
        </div>
      ))}
      {editing ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const data = new FormData(e.currentTarget);
            setAddresses((prev) => [
              ...prev,
              {
                id: Date.now(),
                name: String(data.get("label")),
                address: String(data.get("address")),
              },
            ]);
            setEditing(false);
            toast.success("Demo address added for this session.");
          }}
        >
          <label className="form-label">
            Address label
            <input className="field" required name="label" placeholder="Home or work" />
          </label>
          <label className="form-label mt-4">
            Full address
            <textarea
              className="field"
              required
              name="address"
              placeholder="Use a made-up address"
            />
          </label>
          <button className="button mt-4">Save address</button>
          <button className="table-action ml-4" type="button" onClick={() => setEditing(false)}>
            Cancel
          </button>
        </form>
      ) : (
        <button className="button outline" onClick={() => setEditing(true)}>
          Add a demo address
        </button>
      )}
    </>
  );
}
