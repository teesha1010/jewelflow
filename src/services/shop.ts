import type { CartItem, Coupon, Product } from "@/data/products";
export const formatPrice = (n: number) =>
  `₹${n.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;
export function calculateTotals(cart: CartItem[], products: Product[], coupon?: Coupon) {
  const subtotal = cart.reduce(
    (sum, item) => sum + (products.find((p) => p.id === item.id)?.price ?? 0) * item.quantity,
    0,
  );
  const discount =
    coupon?.active && coupon.expiry >= new Date().toISOString().slice(0, 10)
      ? Math.min(
          subtotal,
          coupon.type === "percent" ? Math.round((subtotal * coupon.value) / 100) : coupon.value,
        )
      : 0;
  const delivery = subtotal === 0 || subtotal >= 1499 ? 0 : 79;
  return { subtotal, discount, delivery, total: subtotal - discount + delivery };
}
export function filterProducts(
  products: Product[],
  filters: { q?: string; category?: string; max?: number; available?: boolean; sort?: string },
) {
  const list = products.filter(
    (p) =>
      p.active &&
      (!filters.q || `${p.name} ${p.category}`.toLowerCase().includes(filters.q.toLowerCase())) &&
      (!filters.category || p.category === filters.category) &&
      p.price <= (filters.max ?? 5000) &&
      (!filters.available || p.stock > 0),
  );
  return list.sort((a, b) =>
    filters.sort === "low"
      ? a.price - b.price
      : filters.sort === "high"
        ? b.price - a.price
        : filters.sort === "bestselling"
          ? b.reviews - a.reviews
          : filters.sort === "newest"
            ? Number(b.id) - Number(a.id)
            : Number(a.id) - Number(b.id),
  );
}
export function isDeliverable(pin: string) {
  return /^[1-9]\d{5}$/.test(pin);
}
export function clampQuantity(quantity: number, stock: number) {
  return Math.max(0, Math.min(Math.floor(quantity), stock));
}
// Frontend-only adapter. Replace these operations with Spring Boot requests when ready.
export const demoService = {
  products: filterProducts,
  totals: calculateTotals,
  delivery: isDeliverable,
};
