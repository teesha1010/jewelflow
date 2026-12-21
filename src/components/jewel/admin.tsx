import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import {
  BarChart3,
  Boxes,
  Check,
  ChevronRight,
  LayoutDashboard,
  Menu,
  Package,
  Plus,
  ShoppingBag,
  Ticket,
  Users,
  ArrowLeft,
  TrendingUp,
  AlertCircle,
} from "lucide-react";
import {
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import { Sheet, SheetContent, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useStore } from "./store";
import { Choice } from "./common";
import { categories, orderSteps, type Product, type Order } from "@/data/products";
import { formatPrice } from "@/services/shop";
import { toast } from "sonner";
const nav = [
  { name: "Products", id: "products", icon: Package },
  { name: "Inventory", id: "inventory", icon: Boxes },
  { name: "Orders", id: "orders", icon: ShoppingBag },
  { name: "Customers", id: "customers", icon: Users },
  { name: "Coupons", id: "coupons", icon: Ticket },
  { name: "Reports", id: "reports", icon: BarChart3 },
];
export function AdminLayout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const links = (
    <nav aria-label="Admin navigation">
      <Link
        to="/admin"
        activeOptions={{ exact: true }}
        activeProps={{ className: "active" }}
        onClick={() => setOpen(false)}
      >
        <LayoutDashboard size={17} />
        Overview
      </Link>
      {nav.map((n) => (
        <Link
          key={n.id}
          to="/admin/$section"
          params={{ section: n.id }}
          activeProps={{ className: "active" }}
          onClick={() => setOpen(false)}
        >
          <n.icon size={17} />
          {n.name}
        </Link>
      ))}
    </nav>
  );
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <Link to="/" className="brand">
          Jewel<span>Flow</span>
        </Link>
        <small>THE BUSINESS OF BEAUTIFUL</small>
        {links}
        <Link className="text-link" to="/">
          <ArrowLeft size={14} />
          Back to storefront
        </Link>
      </aside>
      <main className="admin-main">
        <div className="admin-top">
          <button className="admin-menu-trigger" onClick={() => setOpen(true)}>
            <Menu size={18} />
            JewelFlow admin
          </button>
          <span>JewelFlow / Administration</span>
          <span className="status-pill">Mock data · Demo admin</span>
        </div>
        {children}
      </main>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left">
          <SheetTitle className="brand">JewelFlow</SheetTitle>
          <SheetDescription>Frontend admin demonstration.</SheetDescription>
          <div className="mobile-links">
            {links}
            <Link to="/">Back to storefront</Link>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
export function AdminHeading({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <div className="admin-heading">
      <div>
        <span className="eyebrow">JEWELFLOW STUDIO</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {children}
    </div>
  );
}
const sales = [
  { month: "Jul", revenue: 23500, orders: 32 },
  { month: "Aug", revenue: 31200, orders: 41 },
  { month: "Sep", revenue: 29400, orders: 38 },
  { month: "Oct", revenue: 42800, orders: 57 },
  { month: "Nov", revenue: 38700, orders: 51 },
  { month: "Dec", revenue: 54200, orders: 72 },
];
export function SalesChart({ orders = false }: { orders?: boolean }) {
  return (
    <div className="chart">
      <ResponsiveContainer width="100%" height="100%">
        {orders ? (
          <BarChart data={sales}>
            <CartesianGrid stroke="var(--border)" vertical={false} />
            <XAxis
              dataKey="month"
              tick={{ fill: "var(--muted-foreground)", fontSize: 10 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "var(--muted-foreground)", fontSize: 10 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                background: "var(--card)",
                border: "1px solid var(--border)",
                fontSize: 11,
              }}
            />
            <Bar dataKey="orders" fill="var(--sage)" radius={[3, 3, 0, 0]} isAnimationActive={false} />
          </BarChart>
        ) : (
          <AreaChart data={sales}>
            <defs>
              <linearGradient id="salesFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--gold)" stopOpacity={0.3} />
                <stop offset="100%" stopColor="var(--gold)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="var(--border)" vertical={false} />
            <XAxis
              dataKey="month"
              tick={{ fill: "var(--muted-foreground)", fontSize: 10 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "var(--muted-foreground)", fontSize: 10 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `${Number(v) / 1000}k`}
            />
            <Tooltip
              formatter={(value) => formatPrice(Number(value))}
              contentStyle={{
                background: "var(--card)",
                border: "1px solid var(--border)",
                fontSize: 11,
              }}
            />
            <Area
              isAnimationActive={false}
              type="monotone"
              dataKey="revenue"
              stroke="var(--gold)"
              fill="url(#salesFill)"
              strokeWidth={2}
            />
          </AreaChart>
        )}
      </ResponsiveContainer>
    </div>
  );
}
export function DashboardCards() {
  const s = useStore();
  const cards = [
    {
      title: "Total revenue",
      value: formatPrice(s.orders.reduce((n, o) => n + o.total, 0)),
      icon: TrendingUp,
      note: "Current demo orders",
    },
    {
      title: "Total orders",
      value: String(s.orders.length),
      icon: ShoppingBag,
      note: "Including session orders",
    },
    {
      title: "Total customers",
      value: String(new Set(s.orders.map((o) => o.customer)).size),
      icon: Users,
      note: "Demo customer profiles",
    },
    {
      title: "Active products",
      value: String(s.products.filter((p) => p.active).length),
      icon: Package,
      note: "Beautiful pieces in the collection",
    },
  ];
  return (
    <div className="dashboard-cards">
      {cards.map((c) => (
        <div className="dashboard-card" key={c.title}>
          <span>
            {c.title}
            <c.icon size={15} />
          </span>
          <strong>{c.value}</strong>
          <small>{c.note}</small>
        </div>
      ))}
    </div>
  );
}
export function Dashboard() {
  const s = useStore();
  return (
    <>
      <AdminHeading
        title="A beautiful overview."
        description="Your boutique at a glance. All figures are illustrative demo data."
      />
      <DashboardCards />
      <div className="admin-two-columns">
        <section className="admin-card">
          <h2>
            Sales overview{" "}
            <small className="text-xs text-muted-foreground">· Illustrative six-month trend</small>
          </h2>
          <SalesChart />
        </section>
        <section className="admin-card">
          <h2>Pieces needing a little care</h2>
          {s.products
            .filter((p) => p.active && p.stock <= 5)
            .map((p) => (
              <div className="admin-alert" key={p.id}>
                <img src={p.image} alt={p.name} />
                <span>
                  {p.name}
                  <small>{p.stock ? `${p.stock} pieces remaining` : "Out of stock"}</small>
                </span>
                <AlertCircle size={15} />
              </div>
            ))}
          <Link className="text-link mt-5" to="/admin/$section" params={{ section: "inventory" }}>
            Manage inventory <ChevronRight size={14} />
          </Link>
        </section>
      </div>
      <section>
        <div className="section-title">
          <h2 className="text-3xl">Recent orders</h2>
          <Link className="text-link" to="/admin/$section" params={{ section: "orders" }}>
            View all orders <ChevronRight size={14} />
          </Link>
        </div>
        <OrderTable orders={s.orders.slice(0, 5)} />
      </section>
      <section className="admin-card mt-7">
        <h2>Bestselling pieces</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {[...s.products]
            .filter((p) => p.active)
            .sort((a, b) => b.reviews - a.reviews)
            .slice(0, 3)
            .map((p) => (
              <div className="admin-alert" key={p.id}>
                <img src={p.image} alt={p.name} />
                <span>
                  {p.name}
                  <small>
                    {formatPrice(p.price)} · {p.reviews} demo reviews
                  </small>
                </span>
              </div>
            ))}
        </div>
      </section>
    </>
  );
}
export function ProductManager({ q, onQuery }: { q: string; onQuery: (n: string) => void }) {
  const s = useStore();
  const [editor, setEditor] = useState<Product | null>(null);
  const [open, setOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const list = s.products.filter((p) =>
    `${p.name} ${p.sku}`.toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <>
      <AdminHeading
        title="Your beautiful collection."
        description="Add, edit or deactivate pieces. Changes are saved in this browser’s demo catalogue."
      >
        <button
          className="button"
          onClick={() => {
            setEditor(null);
            setOpen(true);
          }}
        >
          <Plus size={15} />
          Add product
        </button>
      </AdminHeading>
      <div className="admin-toolbar">
        <input
          className="field"
          value={q}
          onChange={(e) => onQuery(e.target.value)}
          aria-label="Search admin products"
          placeholder="Search products or SKU…"
        />
        <span className="text-xs text-muted-foreground">{list.length} products</span>
      </div>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {list.map((p) => (
              <tr key={p.id}>
                <td>
                  <div className="table-product">
                    <img src={p.image} alt="" />
                    <span>
                      {p.name}
                      <small>{p.sku}</small>
                    </span>
                  </div>
                </td>
                <td>{p.category}</td>
                <td>{formatPrice(p.price)}</td>
                <td>{p.stock}</td>
                <td>
                  <span className="status-pill">{p.active ? "Active" : "Inactive"}</span>
                </td>
                <td>
                  <button
                    className="table-action"
                    aria-label={`Edit ${p.name}`}
                    onClick={() => {
                      setEditor(p);
                      setOpen(true);
                    }}
                  >
                    Edit
                  </button>
                  <button
                    className="table-action"
                    onClick={() => {
                      s.setProducts((prev) =>
                        prev.map((x) => (x.id === p.id ? { ...x, active: !x.active } : x)),
                      );
                      toast.success(p.active ? "Product deactivated." : "Product activated.");
                    }}
                  >
                    {p.active ? "Deactivate" : "Activate"}
                  </button>
                  <button
                    className="table-action"
                    aria-label={`Delete ${p.name}`}
                    onClick={() => setDeleteId(p.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!list.length && (
          <p className="p-8 text-center text-muted-foreground">No products match your search.</p>
        )}
      </div>
      <ProductEditor open={open} product={editor} onClose={() => setOpen(false)} />
      <Dialog
        open={!!deleteId}
        onOpenChange={(n) => {
          if (!n) setDeleteId(null);
        }}
      >
        <DialogContent>
          <DialogTitle>Delete this demo piece?</DialogTitle>
          <DialogDescription>
            This removes it from the catalogue and shopping bag. This action cannot be undone.
          </DialogDescription>
          <button
            className="button"
            onClick={() => {
              s.setProducts((prev) => prev.filter((p) => p.id !== deleteId));
              setDeleteId(null);
              toast.success("Demo product deleted.");
            }}
          >
            Confirm deletion
          </button>
          <button className="button outline" onClick={() => setDeleteId(null)}>
            Keep this piece
          </button>
        </DialogContent>
      </Dialog>
    </>
  );
}
function ProductEditor({
  product,
  open,
  onClose,
}: {
  product: Product | null;
  open: boolean;
  onClose: () => void;
}) {
  return (
    <Dialog
      open={open}
      onOpenChange={(n) => {
        if (!n) onClose();
      }}
    >
      <DialogContent className="max-w-xl">
        <DialogTitle className="dialog-heading">
          {product ? "Refine this little luxury" : "Add a little luxury"}
        </DialogTitle>
        <DialogDescription>
          Frontend product editor. Use an image preview or an existing collection photo.
        </DialogDescription>
        {open && (
          <ProductEditorForm key={product?.id ?? "new"} product={product} onClose={onClose} />
        )}
      </DialogContent>
    </Dialog>
  );
}
function ProductEditorForm({ product, onClose }: { product: Product | null; onClose: () => void }) {
  const s = useStore();
  const [category, setCategory] = useState(product?.category ?? "Earrings");
  const [image, setImage] = useState(product?.image ?? s.products[0]?.image ?? "");
  return (
    <form
      className="admin-modal-form"
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const price = Number(data.get("price"));
        const originalPrice = Number(data.get("originalPrice"));
        if (originalPrice < price) {
          toast.error("Original price must be at least the current price.");
          return;
        }
        const sku = String(data.get("sku")).trim();
        if (s.products.some((p) => p.sku === sku && p.id !== product?.id)) {
          toast.error("This SKU is already in use.");
          return;
        }
        const p: Product = {
          id: product?.id ?? String(Date.now()),
          sku,
          name: String(data.get("name")).trim(),
          category,
          price,
          originalPrice,
          stock: Number(data.get("stock")),
          image,
          description: String(data.get("description")),
          material: String(data.get("material")),
          plating: String(data.get("plating")),
          rating: product?.rating ?? 4.8,
          reviews: product?.reviews ?? 0,
          badge: product?.badge ?? "New",
          active: product?.active ?? true,
        };
        s.setProducts((prev) =>
          product ? prev.map((x) => (x.id === p.id ? p : x)) : [...prev, p],
        );
        toast.success(product ? "Product details updated." : "A beautiful new piece added.");
        onClose();
      }}
    >
      <div className="form-label full">
        <div className="upload-preview">
          <img src={image} alt="Product image preview" />
          <label>
            Product photo
            <input
              className="field mt-2"
              type="file"
              accept="image/*"
              aria-label="Upload product image"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  if (file.size > 1500000) {
                    toast.error("Choose an image smaller than 1.5 MB for this demo.");
                    return;
                  }
                  const reader = new FileReader();
                  reader.onload = () => setImage(String(reader.result));
                  reader.readAsDataURL(file);
                }
              }}
            />
          </label>
        </div>
      </div>
      <label className="form-label full">
        Product name
        <input
          className="field"
          name="name"
          required
          defaultValue={product?.name ?? ""}
          minLength={3}
        />
      </label>
      <label className="form-label">
        SKU
        <input className="field" name="sku" required defaultValue={product?.sku ?? ""} />
      </label>
      <div className="form-label">
        Category
        <Choice
          label="Product category"
          value={category}
          onChange={setCategory}
          options={categories.map((c) => ({ value: c, label: c }))}
        />
      </div>
      {[
        { name: "price", label: "Current price (₹)", value: product?.price ?? 899 },
        {
          name: "originalPrice",
          label: "Original price (₹)",
          value: product?.originalPrice ?? 1299,
        },
        { name: "stock", label: "Stock quantity", value: product?.stock ?? 10 },
      ].map((f) => (
        <label className="form-label" key={f.name}>
          {f.label}
          <input
            className="field"
            name={f.name}
            type="number"
            min={f.name === "stock" ? 0 : 1}
            step="1"
            required
            defaultValue={f.value}
          />
        </label>
      ))}
      <label className="form-label">
        Material
        <input
          className="field"
          name="material"
          required
          defaultValue={product?.material ?? "Premium brass alloy"}
        />
      </label>
      <label className="form-label full">
        Plating
        <input
          className="field"
          name="plating"
          required
          defaultValue={product?.plating ?? "18k gold-tone plating"}
        />
      </label>
      <label className="form-label full">
        Description
        <textarea
          className="field"
          required
          name="description"
          defaultValue={product?.description ?? ""}
        />
      </label>
      <button className="button">
        <Check size={15} />
        Save product
      </button>
    </form>
  );
}
export function InventoryManager({ q, onQuery }: { q: string; onQuery: (n: string) => void }) {
  const s = useStore();
  return (
    <>
      <AdminHeading
        title="Thoughtful stock keeping."
        description="Update quantities and keep an eye on your low-stock favourites."
      />
      <div className="admin-toolbar">
        <input
          className="field"
          aria-label="Search inventory"
          placeholder="Search pieces or SKU…"
          value={q}
          onChange={(e) => onQuery(e.target.value)}
        />
      </div>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Product / SKU</th>
              <th>Available stock</th>
              <th>Stock status</th>
              <th>Update stock</th>
            </tr>
          </thead>
          <tbody>
            {s.products
              .filter((p) => `${p.name} ${p.sku}`.toLowerCase().includes(q.toLowerCase()))
              .map((p) => (
                <tr key={p.id}>
                  <td>
                    <div className="table-product">
                      <img src={p.image} alt="" />
                      <span>
                        {p.name}
                        <small>{p.sku}</small>
                      </span>
                    </div>
                  </td>
                  <td>{p.stock}</td>
                  <td>
                    <span className="status-pill">
                      {!p.stock ? "Out of stock" : p.stock < 6 ? "Low stock" : "Healthy stock"}
                    </span>
                  </td>
                  <td>
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        const stock = Number(new FormData(e.currentTarget).get("stock"));
                        s.setProducts((prev) =>
                          prev.map((x) => (x.id === p.id ? { ...x, stock } : x)),
                        );
                        toast.success(`Stock updated for ${p.name}.`);
                      }}
                    >
                      <input
                        className="stock-input"
                        name="stock"
                        type="number"
                        min="0"
                        step="1"
                        required
                        aria-label={`Stock for ${p.name}`}
                        defaultValue={p.stock}
                      />
                      <button className="table-action ml-2">Save stock</button>
                    </form>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
export function OrderTable({ orders, editable = false }: { orders: Order[]; editable?: boolean }) {
  const s = useStore();
  const [detail, setDetail] = useState<Order | null>(null);
  return (
    <>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Order</th>
              <th>Customer</th>
              <th>Total</th>
              <th>Payment</th>
              <th>Status</th>
              <th>Details</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id}>
                <td>
                  {o.id}
                  <small className="block text-muted-foreground mt-1">{o.date}</small>
                </td>
                <td>{o.customer}</td>
                <td>{formatPrice(o.total)}</td>
                <td>{o.payment}</td>
                <td>
                  {editable ? (
                    <Choice
                      label={`Status for ${o.id}`}
                      value={o.status}
                      onChange={(status) => {
                        s.setOrders((prev) =>
                          prev.map((x) => (x.id === o.id ? { ...x, status } : x)),
                        );
                        toast.success("Demo order status updated.");
                      }}
                      options={orderSteps.map((step) => ({ label: step, value: step }))}
                    />
                  ) : (
                    <span className="status-pill">{o.status}</span>
                  )}
                </td>
                <td>
                  <button
                    className="table-action"
                    aria-label={`View order ${o.id}`}
                    onClick={() => setDetail(o)}
                  >
                    View order
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!orders.length && <p className="p-8 text-center">No orders match your search.</p>}
      </div>
      <Dialog
        open={!!detail}
        onOpenChange={(n) => {
          if (!n) setDetail(null);
        }}
      >
        <DialogContent>
          <DialogTitle className="dialog-heading">Order {detail?.id}</DialogTitle>
          <DialogDescription>Customer and item details for this demo order.</DialogDescription>
          {detail && (
            <>
              <p>
                {detail.customer} · {detail.date}
                <br />
                {s.orders.find((o) => o.id === detail.id)?.status} · {detail.payment}
              </p>
              {detail.items.map((i) => {
                const p = s.products.find((p) => p.id === i.id);
                return (
                  <div className="order-mini-items" key={i.id}>
                    {p && <img src={p.image} alt={p.name} />}
                    <span>
                      {p?.name ?? "Removed product"} · Quantity {i.quantity}
                      <small className="block mt-1">
                        {formatPrice((p?.price ?? 0) * i.quantity)}
                      </small>
                    </span>
                  </div>
                );
              })}
              <strong>Total {formatPrice(detail.total)}</strong>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
export function CustomerManager({ q, onQuery }: { q: string; onQuery: (n: string) => void }) {
  const s = useStore();
  const [selected, setSelected] = useState("");
  const names = [...new Set(s.orders.map((o) => o.customer))].filter((n) =>
    n.toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <>
      <AdminHeading
        title="The people behind the moments."
        description="Illustrative customer profiles. Contact details below are made up."
      />
      <div className="admin-toolbar">
        <input
          className="field"
          aria-label="Search customers"
          placeholder="Search customer names…"
          value={q}
          onChange={(e) => onQuery(e.target.value)}
        />
      </div>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Contact</th>
              <th>Orders</th>
              <th>Total spend</th>
              <th>Details</th>
            </tr>
          </thead>
          <tbody>
            {names.map((name, i) => (
              <tr key={name}>
                <td>{name}</td>
                <td>
                  {name.split(" ")[0]?.toLowerCase()}@example.com
                  <small className="block mt-1 text-muted-foreground">
                    Demo phone: 98765 4321{i}
                  </small>
                </td>
                <td>{s.orders.filter((o) => o.customer === name).length}</td>
                <td>
                  {formatPrice(
                    s.orders.filter((o) => o.customer === name).reduce((n, o) => n + o.total, 0),
                  )}
                </td>
                <td>
                  <button className="table-action" onClick={() => setSelected(name)}>
                    View customer
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Dialog
        open={!!selected}
        onOpenChange={(n) => {
          if (!n) setSelected("");
        }}
      >
        <DialogContent>
          <DialogTitle className="dialog-heading">{selected}</DialogTitle>
          <DialogDescription>Demo customer activity and order history.</DialogDescription>
          {s.orders
            .filter((o) => o.customer === selected)
            .map((o) => (
              <div className="summary-lines" key={o.id}>
                <div>
                  <span>
                    {o.id} · {o.status}
                  </span>
                  <strong>{formatPrice(o.total)}</strong>
                </div>
              </div>
            ))}
        </DialogContent>
      </Dialog>
    </>
  );
}
export function CouponManager() {
  const s = useStore();
  const [open, setOpen] = useState(false);
  const [type, setType] = useState("percent");
  return (
    <>
      <AdminHeading
        title="A little treat goes a long way."
        description="Manage demo offers. Active codes can be applied to the shopping bag."
      >
        <button className="button" onClick={() => setOpen(true)}>
          <Plus size={14} />
          Add coupon
        </button>
      </AdminHeading>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Code</th>
              <th>Discount</th>
              <th>Expires</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {s.coupons.map((c) => (
              <tr key={c.code}>
                <td>{c.code}</td>
                <td>{c.type === "percent" ? `${c.value}%` : formatPrice(c.value)}</td>
                <td>{c.expiry}</td>
                <td>
                  <span className="status-pill">{c.active ? "Active" : "Inactive"}</span>
                </td>
                <td>
                  <button
                    className="table-action"
                    onClick={() => {
                      s.setCoupons((prev) =>
                        prev.map((x) => (x.code === c.code ? { ...x, active: !x.active } : x)),
                      );
                      toast.success("Demo coupon updated.");
                    }}
                  >
                    {c.active ? "Deactivate" : "Activate"}
                  </button>
                  <button
                    className="table-action"
                    onClick={() => {
                      s.setCoupons((prev) => prev.filter((x) => x.code !== c.code));
                      toast.success("Demo coupon removed.");
                    }}
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogTitle className="dialog-heading">Make a little magic</DialogTitle>
          <DialogDescription>Create a demo discount code.</DialogDescription>
          <form
            className="form-grid"
            onSubmit={(e) => {
              e.preventDefault();
              const data = new FormData(e.currentTarget);
              const code = String(data.get("code")).toUpperCase().trim();
              const value = Number(data.get("value"));
              if (s.coupons.some((c) => c.code === code)) {
                toast.error("That code already exists.");
                return;
              }
              if (type === "percent" && value > 100) {
                toast.error("Percentage discounts must be 100 or less.");
                return;
              }
              s.setCoupons((prev) => [
                ...prev,
                {
                  code,
                  type: type === "percent" ? "percent" : "fixed",
                  value,
                  expiry: String(data.get("expiry")),
                  active: true,
                },
              ]);
              setOpen(false);
              toast.success("Demo coupon created.");
            }}
          >
            <label className="form-label full">
              Coupon code
              <input className="field" required pattern="[A-Za-z0-9]+" name="code" />
            </label>
            <div className="form-label">
              Discount type
              <Choice
                label="Discount type"
                value={type}
                onChange={setType}
                options={[
                  { value: "percent", label: "Percentage" },
                  { value: "fixed", label: "Fixed amount" },
                ]}
              />
            </div>
            <label className="form-label">
              Discount value
              <input className="field" required type="number" min="1" name="value" />
            </label>
            <label className="form-label full">
              Expiry date
              <input className="field" required type="date" name="expiry" />
            </label>
            <button className="button col-span-2">Create coupon</button>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
export function Reports() {
  const s = useStore();
  return (
    <>
      <AdminHeading
        title="The bigger, beautiful picture."
        description="Sample monthly trends and live totals from your demo orders."
      />
      <DashboardCards />
      <div className="admin-two-columns">
        <section className="admin-card">
          <h2>Revenue trend · sample</h2>
          <SalesChart />
        </section>
        <section className="admin-card">
          <h2>Orders by month · sample</h2>
          <SalesChart orders />
        </section>
      </div>
      <section className="admin-card">
        <h2>Sales summary</h2>
        <div className="summary-lines">
          <div>
            <span>Demo order revenue</span>
            <strong>{formatPrice(s.orders.reduce((n, o) => n + o.total, 0))}</strong>
          </div>
          <div>
            <span>Average demo order value</span>
            <strong>
              {formatPrice(
                s.orders.length ? s.orders.reduce((n, o) => n + o.total, 0) / s.orders.length : 0,
              )}
            </strong>
          </div>
          <div>
            <span>Orders delivered</span>
            <strong>{s.orders.filter((o) => o.status === "Delivered").length}</strong>
          </div>
          <div>
            <span>Active products</span>
            <strong>{s.products.filter((p) => p.active).length}</strong>
          </div>
        </div>
      </section>
      <section className="admin-card mt-6">
        <h2>Bestselling products · demo review ranking</h2>
        {[...s.products]
          .sort((a, b) => b.reviews - a.reviews)
          .slice(0, 5)
          .map((p) => (
            <div className="admin-alert" key={p.id}>
              <img src={p.image} alt={p.name} />
              <span>
                {p.name}
                <small>{p.reviews} demo reviews</small>
              </span>
              <strong>{formatPrice(p.price)}</strong>
            </div>
          ))}
      </section>
    </>
  );
}
