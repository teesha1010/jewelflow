import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import {
  ArrowRight,
  ArrowUp,
  Check,
  ChevronDown,
  Heart,
  Instagram,
  Mail,
  Menu,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
  UserRound,
  X,
} from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { categories } from "@/data/products";
import { formatPrice } from "@/services/shop";
import { toast } from "sonner";
import { useStore } from "./store";
import { Quantity } from "./common";
export function Newsletter({ compact = false }: { compact?: boolean }) {
  const [done, setDone] = useState(false);
  return (
    <form
      className={compact ? "newsletter-form compact" : "newsletter-form"}
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
        toast.success("You’re on the list! This is a demo subscription.");
      }}
    >
      {done ? (
        <p role="status">
          <Check size={17} /> You’re on the list. A little elegance awaits.
        </p>
      ) : (
        <>
          <input
            type="email"
            required
            aria-label="Email for newsletter"
            placeholder="Your email address"
          />
          <button aria-label="Subscribe to newsletter" type="submit">
            {compact ? (
              <ArrowRight size={20} />
            ) : (
              <>
                Subscribe <ArrowRight size={16} />
              </>
            )}
          </button>
        </>
      )}
    </form>
  );
}
export function Layout({ children }: { children: ReactNode }) {
  const s = useStore();
  const path = useRouterState({ select: (r) => r.location.pathname });
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [q, setQ] = useState("");
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    setMenu(false);
    setSearch(false);
    window.scrollTo({ top: 0 });
  }, [path]);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  if (path.startsWith("/admin")) return <>{children}</>;
  return (
    <>
      <div className="announcement">
        <span>A little luxury, every day.</span>
        <span className="announcement-center">
          Complimentary shipping on orders above ₹1,499 <ArrowRight size={12} />
        </span>
        <span className="announcement-right">Thoughtfully made. Beautifully worn.</span>
      </div>
      <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
        <div className="nav-wrap">
          <button
            className="icon-button mobile-menu"
            aria-label="Open menu"
            onClick={() => setMenu(true)}
          >
            <Menu size={21} />
          </button>
          <Link to="/" className="brand" aria-label="JewelFlow home">
            Jewel<span>Flow</span>
            <i>EVERYDAY. EXTRAORDINARY.</i>
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            <Link to="/" activeProps={{ className: "active" }} activeOptions={{ exact: true }}>
              Home
            </Link>
            <Link to="/shop">Shop</Link>
            <div className="category-nav">
              <button>
                Categories <ChevronDown size={11} />
              </button>
              <div className="category-dropdown">
                {categories.map((c) => (
                  <Link key={c} to="/shop" search={{ category: c }}>
                    {c}
                  </Link>
                ))}
              </div>
            </div>
            <Link to="/shop" search={{ sort: "newest" }}>
              New Arrivals
            </Link>
            <Link to="/shop" search={{ sort: "bestselling" }}>
              Bestsellers
            </Link>
            <Link to="/about">Our Story</Link>
          </nav>
          <div className="nav-icons">
            <button
              className="icon-button"
              aria-label="Search jewellery"
              onClick={() => {
                if (path === "/") {
                  const input = document.getElementById("homepage-search");
                  input?.closest("section")?.scrollIntoView({
                    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                      ? "instant"
                      : "smooth",
                    block: "center",
                  });
                  input?.focus({ preventScroll: true });
                } else {
                  setSearch(true);
                }
              }}
            >
              <Search size={19} />
            </button>
            <Link
              className="icon-button wishlist-nav"
              to="/wishlist"
              aria-label={`Wishlist, ${s.wishlist.length} pieces`}
            >
              <Heart size={19} />
              {s.wishlist.length > 0 && <small>{s.wishlist.length}</small>}
            </Link>
            <Link className="icon-button account-nav" to="/account" aria-label="My account">
              <UserRound size={19} />
            </Link>
            <button
              className="icon-button bag-button"
              aria-label={`Shopping bag, ${s.cart.reduce((n, i) => n + i.quantity, 0)} pieces`}
              onClick={() => s.setDrawer(true)}
            >
              <ShoppingBag size={19} />
              <small>{s.cart.reduce((n, i) => n + i.quantity, 0)}</small>
            </button>
          </div>
        </div>
      </header>
      <main>{children}</main>
      <div className="service-strip">
        <span>
          <Truck /> Thoughtful delivery
        </span>
        <span>
          <ShieldCheck /> Quality you can trust
        </span>
        <span>
          <Sparkles /> Made for your moments
        </span>
        <span>
          <Heart /> A little luxury, within reach
        </span>
      </div>
      <footer className="site-footer">
        <div className="footer-main">
          <div>
            <Link to="/" className="brand footer-brand">
              Jewel<span>Flow</span>
            </Link>
            <p>
              Beautiful pieces. Meaningful moments.
              <br />A little elegance, made to be yours.
            </p>
            <div className="social-links">
              <a
                href="https://www.instagram.com/"
                aria-label="Instagram"
                target="_blank"
                rel="noreferrer"
              >
                <Instagram size={18} />
              </a>
              <a href="mailto:hello@example.com" aria-label="Email JewelFlow">
                <Mail size={18} />
              </a>
            </div>
          </div>
          <div>
            <h3>Explore</h3>
            {categories.slice(0, 4).map((c) => (
              <Link key={c} to="/shop" search={{ category: c }}>
                {c}
              </Link>
            ))}
          </div>
          <div>
            <h3>Here to help</h3>
            {["Shipping & delivery", "Returns & exchanges", "Jewellery care", "Contact us"].map(
              (c, i) => (
                <Link
                  key={c}
                  to="/policies/$slug"
                  params={{ slug: ["shipping", "returns", "care", "contact"][i] ?? "contact" }}
                >
                  {c}
                </Link>
              ),
            )}
            <Link to="/account">My account</Link>
          </div>
          <div>
            <h3>Stay in our circle</h3>
            <p>
              New collections, quiet inspirations,
              <br />
              and a little something just for you.
            </p>
            <Newsletter compact />
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 JewelFlow. All rights reserved.</span>
          <span>
            <Link to="/policies/$slug" params={{ slug: "privacy" }}>
              Privacy policy
            </Link>
            <Link to="/policies/$slug" params={{ slug: "terms" }}>
              Terms & conditions
            </Link>
            <Link to="/admin">Admin demo</Link>
          </span>
          <span>Designed for your everyday extraordinary.</span>
        </div>
      </footer>
      <Sheet open={menu} onOpenChange={setMenu}>
        <SheetContent side="left">
          <SheetTitle className="brand">JewelFlow</SheetTitle>
          <SheetDescription>Find your everyday extraordinary.</SheetDescription>
          <nav className="mobile-links">
            <Link to="/">Home</Link>
            <Link to="/shop">Shop all</Link>
            {categories.map((c) => (
              <Link key={c} to="/shop" search={{ category: c }}>
                {c}
              </Link>
            ))}
            <Link to="/about">Our story</Link>
            <Link to="/wishlist">Wishlist</Link>
            <Link to="/account">My account</Link>
          </nav>
        </SheetContent>
      </Sheet>
      <Dialog open={search} onOpenChange={setSearch}>
        <DialogContent>
          <DialogTitle className="dialog-heading">Find your little luxury</DialogTitle>
          <DialogDescription>Search pieces, styles or categories.</DialogDescription>
          <input
            className="field"
            aria-label="Search pieces"
            placeholder="Try pearl, hoops, necklaces…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <div className="search-results">
            {s.products
              .filter(
                (p) =>
                  p.active && `${p.name} ${p.category}`.toLowerCase().includes(q.toLowerCase()),
              )
              .slice(0, 4)
              .map((p) => (
                <Link
                  to="/product/$id"
                  params={{ id: p.id }}
                  key={p.id}
                  onClick={() => setSearch(false)}
                >
                  <img src={p.image} alt="" />
                  <span>
                    {p.name}
                    <small>{formatPrice(p.price)}</small>
                  </span>
                  <ArrowRight size={16} />
                </Link>
              ))}
          </div>
          <Link to="/shop" search={{ q }} className="button" onClick={() => setSearch(false)}>
            Explore all results <ArrowRight size={16} />
          </Link>
        </DialogContent>
      </Dialog>
      <CartDrawer />
      {scrolled && (
        <button
          className="scroll-top"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <ArrowUp size={18} />
        </button>
      )}
      {s.ready && (
        <span className="sr-only" data-testid="demo-ready">
          Shopping demo ready
        </span>
      )}
    </>
  );
}
export function CartItems() {
  const s = useStore();
  return (
    <div className="cart-items">
      {s.cart.map((item) => {
        const p = s.products.find((p) => p.id === item.id);
        if (!p) return null;
        return (
          <article className="cart-item" key={p.id}>
            <Link to="/product/$id" params={{ id: p.id }} onClick={() => s.setDrawer(false)}>
              <img src={p.image} alt={p.name} />
            </Link>
            <div>
              <Link to="/product/$id" params={{ id: p.id }} onClick={() => s.setDrawer(false)}>
                {p.name}
              </Link>
              <small>{p.plating}</small>
              <strong>{formatPrice(p.price)}</strong>
              <Quantity value={item.quantity} max={p.stock} onChange={(n) => s.quantity(p.id, n)} />
            </div>
            <button
              className="icon-button"
              aria-label={`Remove ${p.name} from bag`}
              onClick={() => s.quantity(p.id, 0)}
            >
              <X size={16} />
            </button>
          </article>
        );
      })}
    </div>
  );
}
export function Summary() {
  const s = useStore();
  return (
    <div className="summary-lines">
      <div>
        <span>Subtotal</span>
        <span>{formatPrice(s.totals.subtotal)}</span>
      </div>
      {s.totals.discount > 0 && (
        <div>
          <span>Discount · {s.couponCode}</span>
          <span>−{formatPrice(s.totals.discount)}</span>
        </div>
      )}
      <div>
        <span>Delivery</span>
        <span>{s.totals.delivery ? formatPrice(s.totals.delivery) : "Complimentary"}</span>
      </div>
      <div className="summary-total">
        <span>Total</span>
        <strong>{formatPrice(s.totals.total)}</strong>
      </div>
    </div>
  );
}
function CartDrawer() {
  const s = useStore();
  return (
    <Sheet open={s.drawer} onOpenChange={s.setDrawer}>
      <SheetContent className="cart-drawer">
        <SheetTitle className="dialog-heading">
          Your shopping bag <small>({s.cart.reduce((n, i) => n + i.quantity, 0)})</small>
        </SheetTitle>
        <SheetDescription>A little elegance, coming your way.</SheetDescription>
        {s.cart.length ? (
          <>
            <div className="bag-note">
              <Check size={15} /> Beautiful choice. Make it yours.
            </div>
            <CartItems />
            <div className="drawer-bottom">
              <Summary />
              <Link to="/checkout" className="button" onClick={() => s.setDrawer(false)}>
                Proceed to checkout <ArrowRight size={16} />
              </Link>
              <Link to="/cart" className="text-link" onClick={() => s.setDrawer(false)}>
                View shopping bag
              </Link>
              <p className="demo-note">Demo shopping experience · no real payments</p>
            </div>
          </>
        ) : (
          <div className="empty-state">
            <ShoppingBag size={36} />
            <h2>Room for a little beauty</h2>
            <p>Discover a piece that feels like you.</p>
            <Link to="/shop" className="button" onClick={() => s.setDrawer(false)}>
              Explore the collection
            </Link>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
