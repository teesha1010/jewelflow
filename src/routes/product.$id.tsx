import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Truck } from "lucide-react";
import { useStore } from "@/components/jewel/store";
import {
  Price,
  Quantity,
  Stars,
  WishButton,
  ProductGrid,
  SectionTitle,
  Empty,
} from "@/components/jewel/common";
import { isDeliverable } from "@/services/shop";
import { initialProducts, images } from "@/data/products";
import { metadata } from "@/lib/metadata";
export const Route = createFileRoute("/product/$id")({
  head: ({ params }) => {
    const p = initialProducts.find((p) => p.id === params.id);
    return metadata(
      `${p?.name ?? "Beautiful jewellery"} — JewelFlow`,
      p?.description ?? "Discover a thoughtfully crafted JewelFlow piece.",
      p?.image,
    );
  },
  component: ProductDetail,
});
function ProductDetail() {
  const { id } = Route.useParams();
  const s = useStore();
  const p = s.products.find((p) => p.id === id && p.active);
  const [qty, setQty] = useState(1);
  const [image, setImage] = useState(0);
  const [pin, setPin] = useState("");
  const [pinResult, setPinResult] = useState("");
  const navigate = Route.useNavigate();
  useEffect(() => {
    s.view(id);
    setQty(1);
    setImage(0);
    setPinResult("");
  }, [id]);
  if (!p)
    return (
      <Empty
        title="This piece is taking a little break"
        description="Explore the collection to find another favourite."
      />
    );
  const gallery = [p.image, images.stillLife, images.editorial];
  return (
    <div className="page-content">
      <div className="breadcrumbs">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/shop" search={{ category: p.category }}>
          {p.category}
        </Link>
        <span>/</span>
        <span>{p.name}</span>
      </div>
      <section className="product-detail">
        <div>
          <div className="gallery-main">
            <AnimatePresence mode="wait">
              <motion.img
                key={`${id}-${image}`}
                initial={{ opacity: 0, scale: 1.025 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                src={gallery[image]}
                alt={image === 0 ? p.name : "JewelFlow styling inspiration"}
                fetchPriority="high"
              />
            </AnimatePresence>
          </div>
          <div className="gallery-thumbs">
            {gallery.map((img, i) => (
              <button
                key={img}
                className={image === i ? "active" : ""}
                aria-label={`View ${i === 0 ? "product" : "styling inspiration"} image ${i + 1}`}
                aria-pressed={image === i}
                onClick={() => setImage(i)}
              >
                <img src={img} alt="" />
              </button>
            ))}
          </div>
          <p className="demo-note">
            Styling images are collection inspiration; the first image shows this piece.
          </p>
        </div>
        <div className="product-info">
          <span className="eyebrow">
            {p.category} · {p.badge || "EVERYDAY ELEGANCE"}
          </span>
          <h1>{p.name}</h1>
          <div className="rating-row">
            <Stars />
            <span>
              {p.rating.toFixed(1)} · {p.reviews} reviews
            </span>
          </div>
          <Price product={p} />
          <p>{p.description}</p>
          <div className="stock-label">
            {p.stock > 0
              ? `● In stock${p.stock < 6 ? ` — only ${p.stock} pieces left` : ""}`
              : "Currently out of stock"}
          </div>
          <div className="detail-actions">
            <Quantity value={qty} max={p.stock} onChange={setQty} />
            <button className="button" disabled={!p.stock} onClick={() => s.add(p.id, qty)}>
              Add to bag <ArrowRight size={16} />
            </button>
          </div>
          <button
            className="button outline"
            disabled={!p.stock}
            onClick={() => {
              s.add(p.id, qty);
              s.setDrawer(false);
              navigate({ to: "/checkout" });
            }}
          >
            Buy now
          </button>
          <div className="detail-wish">
            <WishButton product={p} />
            {s.wishlist.includes(p.id) ? "Saved to your wishlist" : "Save for a beautiful day"}
          </div>
          <div className="pin-check">
            <input
              className="field"
              aria-label="Delivery PIN code"
              placeholder="Enter your 6-digit PIN code"
              value={pin}
              maxLength={6}
              onChange={(e) => setPin(e.target.value)}
            />
            <button
              className="button outline"
              onClick={() =>
                setPinResult(
                  isDeliverable(pin)
                    ? "Delivery available · estimated in 3–5 days (demo)"
                    : "Please enter a valid 6-digit Indian PIN code.",
                )
              }
            >
              Check
            </button>
          </div>
          {pinResult && (
            <p className="pin-result" role="status">
              <Truck size={14} className="inline mr-2" />
              {pinResult}
            </p>
          )}
          <details className="info-accordion" open>
            <summary>Material & details</summary>
            <p>
              {p.material}
              <br />
              {p.plating}
              <br />
              SKU: {p.sku}
              <br />
              Nickel-conscious finish. Store in a dry, soft pouch.
            </p>
          </details>
          <details className="info-accordion">
            <summary>Shipping & returns</summary>
            <p>
              Complimentary shipping above ₹1,499. Otherwise ₹79. Demo delivery in 3–5 business
              days. Unworn pieces may be returned within 7 days.{" "}
              <Link to="/policies/$slug" params={{ slug: "returns" }} className="text-link">
                Read our return policy
              </Link>
            </p>
          </details>
          <details className="info-accordion">
            <summary>Care for your little luxury</summary>
            <p>
              Keep away from water, perfume and harsh chemicals. Gently wipe with a soft cloth after
              wearing, and keep each piece in its own pouch.
            </p>
          </details>
        </div>
      </section>
      <section className="detail-below">
        <div>
          <h2>A little more about this piece</h2>
          <p>
            {p.description} Your order arrives in our signature reusable jewellery pouch, ready to
            gift or keep close.
          </p>
        </div>
        <div>
          <h2>Love notes from our community</h2>
          <Stars />
          <p>
            “Even more beautiful in person. Delicate, comfortable and the perfect finishing touch.”
          </p>
          <p>— Ananya S. · Verified demo review</p>
        </div>
      </section>
      <section className="py-8">
        <SectionTitle
          eyebrow="A BEAUTIFUL PAIRING"
          title="You might also love."
          category={p.category}
        />
        <ProductGrid
          products={s.products
            .filter((x) => x.active && x.id !== p.id && x.category === p.category)
            .slice(0, 4)}
        />
      </section>
      {s.recent.filter((x) => x !== id).length > 0 && (
        <section className="py-8">
          <SectionTitle eyebrow="A SECOND LOOK" title="Recently admired." />
          <ProductGrid
            products={s.products.filter((x) => s.recent.includes(x.id) && x.id !== id && x.active)}
          />
        </section>
      )}
    </div>
  );
}
