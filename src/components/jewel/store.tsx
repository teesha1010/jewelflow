import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import {
  initialProducts,
  initialOrders,
  initialCoupons,
  type Product,
  type CartItem,
  type Order,
  type Coupon,
} from "@/data/products";
import { calculateTotals, clampQuantity } from "@/services/shop";
import { toast } from "sonner";
interface Store {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  cart: CartItem[];
  wishlist: string[];
  toggleWish: (id: string) => void;
  add: (id: string, qty?: number) => void;
  quantity: (id: string, n: number) => void;
  drawer: boolean;
  setDrawer: (n: boolean) => void;
  ready: boolean;
  orders: Order[];
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
  coupons: Coupon[];
  setCoupons: React.Dispatch<React.SetStateAction<Coupon[]>>;
  couponCode: string;
  applyCoupon: (code: string) => boolean;
  totals: ReturnType<typeof calculateTotals>;
  placeOrder: (name: string, payment: string) => Order;
  user: string;
  setUser: (n: string) => void;
  recent: string[];
  view: (id: string) => void;
}
const Context = createContext<Store | null>(null);
export function StoreProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState(initialProducts);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [orders, setOrders] = useState(initialOrders);
  const [coupons, setCoupons] = useState(initialCoupons);
  const [couponCode, setCouponCode] = useState("");
  const [drawer, setDrawer] = useState(false);
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState("");
  const [recent, setRecent] = useState<string[]>([]);
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("jewelflow-demo") ?? "null") as {
        cart?: CartItem[];
        wishlist?: string[];
        products?: Product[];
        coupons?: Coupon[];
        couponCode?: string;
      } | null;
      if (saved) {
        const loaded = Array.isArray(saved.products) ? saved.products : initialProducts;
        setProducts(loaded);
        setCart(
          Array.isArray(saved.cart)
            ? saved.cart
                .filter((i) => loaded.some((p) => p.id === i.id && p.active && p.stock > 0))
                .map((i) => ({
                  ...i,
                  quantity: clampQuantity(
                    i.quantity,
                    loaded.find((p) => p.id === i.id)?.stock ?? 0,
                  ),
                }))
                .filter((i) => i.quantity > 0)
            : [],
        );
        setWishlist(Array.isArray(saved.wishlist) ? saved.wishlist : []);
        if (Array.isArray(saved.coupons)) setCoupons(saved.coupons);
        setCouponCode(saved.couponCode ?? "");
      }
    } catch {
      toast.info("Your shopping bag has been reset.");
    }
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(
        "jewelflow-demo",
        JSON.stringify({ cart, wishlist, products, coupons, couponCode }),
      );
    } catch {
      toast.info("Browser storage is full or unavailable. Your changes will last for this session only.", { id: "storage-warning" });
    }
  }, [cart, wishlist, products, coupons, couponCode, ready]);
  useEffect(() => {
    setCart((prev) =>
      prev
        .map((i) => ({
          ...i,
          quantity: clampQuantity(
            i.quantity,
            products.find((p) => p.id === i.id && p.active)?.stock ?? 0,
          ),
        }))
        .filter((i) => i.quantity > 0),
    );
  }, [products]);
  function add(id: string, qty = 1) {
    const p = products.find((p) => p.id === id);
    if (!p || !p.active || p.stock === 0) {
      toast.error("This piece is currently out of stock.");
      return;
    }
    const old = cart.find((i) => i.id === id)?.quantity ?? 0;
    if (old >= p.stock) {
      toast.info("All available pieces are already in your bag.");
      return;
    }
    setCart((prev) => {
      const existing = prev.find((i) => i.id === id);
      return existing
        ? prev.map((i) =>
            i.id === id ? { ...i, quantity: clampQuantity(i.quantity + qty, p.stock) } : i,
          )
        : [...prev, { id, quantity: clampQuantity(qty, p.stock) }];
    });
    setDrawer(true);
    toast.success("A little elegance added to your bag.");
  }
  function quantity(id: string, n: number) {
    const stock = products.find((p) => p.id === id)?.stock ?? 0;
    setCart((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, quantity: clampQuantity(n, stock) } : i))
        .filter((i) => i.quantity > 0),
    );
  }
  function toggleWish(id: string) {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }
  function applyCoupon(code: string) {
    const normalized = code.toUpperCase().trim();
    const found = coupons.find(
      (c) => c.code === normalized && c.active && c.expiry >= new Date().toISOString().slice(0, 10),
    );
    if (found) {
      setCouponCode(normalized);
      toast.success("Your little treat has been applied.");
      return true;
    }
    toast.error("This code is invalid or has expired.");
    return false;
  }
  const totals = calculateTotals(
    cart,
    products,
    coupons.find((c) => c.code === couponCode),
  );
  function placeOrder(name: string, payment: string) {
    const order: Order = {
      id: `JF-${Date.now().toString().slice(-6)}`,
      date: new Date().toLocaleDateString("en-GB"),
      items: [...cart],
      total: totals.total,
      status: "Order Confirmed",
      payment: payment === "cod" ? "Cash on Delivery" : "Demo paid",
      customer: name,
    };
    setOrders((prev) => [order, ...prev]);
    setCart([]);
    setCouponCode("");
    setDrawer(false);
    return order;
  }
  return (
    <Context.Provider
      value={{
        products,
        setProducts,
        cart,
        wishlist,
        toggleWish,
        add,
        quantity,
        drawer,
        setDrawer,
        ready,
        orders,
        setOrders,
        coupons,
        setCoupons,
        couponCode,
        applyCoupon,
        totals,
        placeOrder,
        user,
        setUser,
        recent,
        view: (id) => setRecent((prev) => [id, ...prev.filter((x) => x !== id)].slice(0, 4)),
      }}
    >
      {children}
    </Context.Provider>
  );
}
export function useStore() {
  const ctx = useContext(Context);
  if (!ctx) throw new Error("StoreProvider is required");
  return ctx;
}
