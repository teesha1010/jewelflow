import a1 from "@/assets/jewel-1.asset.json";
import a2 from "@/assets/jewel-2.asset.json";
import a3 from "@/assets/jewel-3.asset.json";
import a4 from "@/assets/jewel-4.asset.json";
import a5 from "@/assets/jewel-5.asset.json";
import a6 from "@/assets/jewel-6.asset.json";
import a7 from "@/assets/jewel-7.asset.json";
import a8 from "@/assets/jewel-8.asset.json";
import a9 from "@/assets/jewel-9.asset.json";
import a10 from "@/assets/jewel-10.asset.json";
import a11 from "@/assets/jewel-11.asset.json";
import a12 from "@/assets/jewel-12.asset.json";
import a13 from "@/assets/jewel-13.asset.json";
import a14 from "@/assets/jewel-14.asset.json";
import a15 from "@/assets/jewel-15.asset.json";
import a16 from "@/assets/jewel-16.asset.json";
import a17 from "@/assets/jewel-17.asset.json";
import a18 from "@/assets/jewel-18.asset.json";
import a19 from "@/assets/jewel-19.asset.json";
import a20 from "@/assets/jewel-20.asset.json";
import editorial from "@/assets/editorial.asset.json";
import stillLife from "@/assets/still-life.asset.json";
export const images = { editorial: editorial.url, stillLife: stillLife.url };
export const categories = [
  "Earrings",
  "Necklaces",
  "Rings",
  "Bangles",
  "Bracelets",
  "Jewellery Sets",
];
export interface Product {
  id: string;
  sku: string;
  name: string;
  category: string;
  description: string;
  price: number;
  originalPrice: number;
  image: string;
  material: string;
  plating: string;
  stock: number;
  rating: number;
  reviews: number;
  badge: string;
  active: boolean;
}
const assets = [
  a1,
  a2,
  a3,
  a4,
  a5,
  a6,
  a7,
  a8,
  a9,
  a10,
  a11,
  a12,
  a13,
  a14,
  a15,
  a16,
  a17,
  a18,
  a19,
  a20,
];
const names = [
  "Aurelia Pearl Drop Earrings",
  "The Everyday Gold Hoops",
  "Emerald Muse Drop Earrings",
  "Petite Pearl Studs",
  "Golden Hour Layered Necklace",
  "Luna Pearl Pendant",
  "Royal Kundan Necklace",
  "Solstice Sun Pendant",
  "The Sculpted Gold Ring",
  "Emerald Eternity Ring",
  "Pearl Promise Ring",
  "Twisted Gold Stacking Ring",
  "Heritage Floral Bangle",
  "Golden Vine Bangle",
  "Serenity Pearl Bracelet",
  "The Link Bracelet",
  "The Maharani Kundan Set",
  "Moonlight Pearl Set",
  "Blossom Gold Earrings",
  "The Heirloom Cuff",
];
const cats = [
  "Earrings",
  "Earrings",
  "Earrings",
  "Earrings",
  "Necklaces",
  "Necklaces",
  "Necklaces",
  "Necklaces",
  "Rings",
  "Rings",
  "Rings",
  "Rings",
  "Bangles",
  "Bangles",
  "Bracelets",
  "Bracelets",
  "Jewellery Sets",
  "Jewellery Sets",
  "Earrings",
  "Bracelets",
];
const prices = [
  899, 699, 1299, 499, 1199, 899, 2499, 799, 599, 999, 649, 449, 1499, 799, 899, 699, 3299, 2199,
  799, 1399,
];
export const initialProducts: Product[] = names.map((name, i) => ({
  id: String(i + 1),
  sku: `JF-${String(i + 1).padStart(4, "0")}`,
  name,
  category: cats[i] ?? "Earrings",
  description: `A little elegance, made to be yours. Our ${name.toLowerCase()} brings together timeless craftsmanship and a modern sensibility. Thoughtfully designed to take you from everyday moments to your most special occasions.`,
  price: prices[i] ?? 899,
  originalPrice: (prices[i] ?? 899) + 400,
  image: assets[i]?.url ?? a1.url,
  material: "Premium brass alloy, hand-set accents",
  plating: "18k gold-tone plating",
  stock: i === 19 ? 0 : i % 5 === 0 ? 4 : 18 + i,
  rating: 4.7 + (i % 3) * 0.1,
  reviews: 24 + i * 7,
  badge: i < 4 ? "New" : i % 3 === 0 ? "Bestseller" : i % 5 === 0 ? "Limited stock" : "",
  active: true,
}));
export interface CartItem {
  id: string;
  quantity: number;
}
export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  status: string;
  payment: string;
  customer: string;
}
export const orderSteps = [
  "Order Confirmed",
  "Processing",
  "Packed",
  "Out for Delivery",
  "Delivered",
];
export const initialOrders: Order[] = [
  {
    id: "JF-10428",
    date: "12 Dec 2026",
    items: [
      { id: "1", quantity: 1 },
      { id: "5", quantity: 1 },
    ],
    total: 2098,
    status: "Packed",
    payment: "Paid",
    customer: "Ananya Sharma",
  },
  {
    id: "JF-10387",
    date: "02 Dec 2026",
    items: [{ id: "2", quantity: 2 }],
    total: 1398,
    status: "Delivered",
    payment: "Paid",
    customer: "Meera Patel",
  },
];
export interface Coupon {
  code: string;
  type: "percent" | "fixed";
  value: number;
  active: boolean;
  expiry: string;
}
export const initialCoupons: Coupon[] = [
  { code: "WELCOME10", type: "percent", value: 10, active: true, expiry: "2027-12-31" },
  { code: "LITTLEJOY", type: "fixed", value: 150, active: true, expiry: "2027-06-30" },
];
