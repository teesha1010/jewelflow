import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Heart, Minus, Plus, Star } from "lucide-react";
import type { ReactNode } from "react";
import type { Product } from "@/data/products";
import { useStore } from "./store";
import { formatPrice } from "@/services/shop";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.65 }}
    >
      {children}
    </motion.div>
  );
}
export function PageHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="page-heading">
      <div className="eyebrow">{eyebrow}</div>
      <h1>{title}</h1>
      {description && <p>{description}</p>}
    </div>
  );
}
export function Price({ product }: { product: Product }) {
  return (
    <span className="price">
      {formatPrice(product.price)} <del>{formatPrice(product.originalPrice)}</del>
    </span>
  );
}
export function WishButton({ product }: { product: Product }) {
  const s = useStore();
  const saved = s.wishlist.includes(product.id);
  return (
    <motion.button
      whileTap={{ scale: 1.25 }}
      className={`wish-button ${saved ? "saved" : ""}`}
      aria-label={`${saved ? "Remove" : "Save"} ${product.name} ${saved ? "from" : "to"} wishlist`}
      aria-pressed={saved}
      onClick={() => s.toggleWish(product.id)}
    >
      <Heart size={18} fill={saved ? "currentColor" : "none"} />
    </motion.button>
  );
}
export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const s = useStore();
  return (
    <motion.article
      className="product-card"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: (index % 4) * 0.06 }}
    >
      <div className="product-picture">
        <Link to="/product/$id" params={{ id: product.id }} aria-label={`View ${product.name}`}>
          <motion.img
            src={product.image}
            alt={product.name}
            loading="lazy"
            initial={{ scale: 1.1 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: (index % 4) * 0.07 }}
          />
        </Link>
        {product.badge && (
          <span className={`product-badge ${product.badge === "New" ? "new" : ""}`}>
            {product.badge}
          </span>
        )}
        <WishButton product={product} />
        <button className="quick-add" disabled={!product.stock} onClick={() => s.add(product.id)}>
          <Plus size={14} />
          {product.stock ? "Add to bag" : "Out of stock"}
        </button>
      </div>
      <p className="product-category">{product.category}</p>
      <Link className="product-name" to="/product/$id" params={{ id: product.id }}>
        {product.name}
      </Link>
      <Price product={product} />
    </motion.article>
  );
}
export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="product-grid">
      {products.map((p, i) => (
        <ProductCard key={p.id} product={p} index={i} />
      ))}
    </div>
  );
}
export function SectionTitle({
  eyebrow,
  title,
  description,
  category,
  sort,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  category?: string;
  sort?: string;
}) {
  return (
    <div className="section-title">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      <Link
        className="text-link"
        to="/shop"
        search={{ ...(category ? { category } : {}), ...(sort ? { sort } : {}) }}
      >
        View all pieces <ArrowRight size={16} />
      </Link>
    </div>
  );
}
export function Quantity({
  value,
  max,
  onChange,
}: {
  value: number;
  max: number;
  onChange: (n: number) => void;
}) {
  return (
    <div className="quantity">
      <button
        aria-label="Decrease quantity"
        disabled={value <= 1}
        onClick={() => onChange(value - 1)}
      >
        <Minus size={13} />
      </button>
      <motion.span key={value} initial={{ opacity: 0.2, y: 3 }} animate={{ opacity: 1, y: 0 }}>
        {value}
      </motion.span>
      <button
        aria-label="Increase quantity"
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
      >
        <Plus size={13} />
      </button>
    </div>
  );
}
export function Stars() {
  return (
    <span className="stars" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} size={12} fill="currentColor" />
      ))}
    </span>
  );
}
export function Choice({
  value,
  onChange,
  options,
  label,
}: {
  value: string;
  onChange: (n: string) => void;
  options: { value: string; label: string }[];
  label: string;
}) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger aria-label={label}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {options.map((o) => (
          <SelectItem value={o.value} key={o.value}>
            {o.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
export function Empty({ title, description }: { title: string; description: string }) {
  return (
    <div className="empty-state">
      <Heart size={36} strokeWidth={1} />
      <h2>{title}</h2>
      <p>{description}</p>
      <Link to="/shop" className="button">
        Explore the collection <ArrowRight size={16} />
      </Link>
    </div>
  );
}
