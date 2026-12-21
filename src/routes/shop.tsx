import { createFileRoute, Link } from "@tanstack/react-router";
import { useStore } from "@/components/jewel/store";
import { Choice, PageHeading, ProductGrid, Empty } from "@/components/jewel/common";
import { categories } from "@/data/products";
import { filterProducts, formatPrice } from "@/services/shop";
import { Slider } from "@/components/ui/slider";
import { metadata } from "@/lib/metadata";
export const Route = createFileRoute("/shop")({
  validateSearch: (
    raw: Record<string, unknown>,
  ): {
    q?: string;
    category?: string;
    sort?: string;
    max?: number;
    available?: boolean;
    limit?: number;
  } => ({
    ...(typeof raw["q"] === "string" ? { q: raw["q"] } : {}),
    ...(typeof raw["category"] === "string" ? { category: raw["category"] } : {}),
    ...(typeof raw["sort"] === "string" ? { sort: raw["sort"] } : {}),
    ...(raw["max"] ? { max: Number(raw["max"]) } : {}),
    ...(raw["available"]
      ? { available: raw["available"] === true || raw["available"] === "true" }
      : {}),
    ...(raw["limit"] ? { limit: Number(raw["limit"]) } : {}),
  }),
  head: () =>
    metadata(
      "Shop the Collection — JewelFlow",
      "Explore gold-tone earrings, necklaces, rings and beautifully curated jewellery sets.",
    ),
  component: Shop,
});
function Shop() {
  const s = useStore();
  const filters = Route.useSearch();
  const navigate = Route.useNavigate();
  const update = (next: typeof filters) => navigate({ to: ".", search: { ...filters, ...next } });
  const results = filterProducts(s.products, filters);
  const limit = Math.max(6, filters.limit ?? 9);
  return (
    <>
      <PageHeading
        eyebrow="YOUR EVERYDAY EXTRAORDINARY"
        title={filters.category ?? "The collection"}
        description="Thoughtfully chosen pieces. Beautifully, unmistakably you."
      />
      <div className="page-content">
        <div className="breadcrumbs">
          <Link to="/">Home</Link>
          <span>/</span>
          <span>Shop {filters.category && `/ ${filters.category}`}</span>
        </div>
        <div className="shop-layout">
          <aside className="filter-sidebar" aria-label="Product filters">
            <div className="filter-group">
              <h3>Categories</h3>
              <div>
                {["All pieces", ...categories].map((c) => (
                  <label key={c}>
                    <input
                      type="radio"
                      name="category"
                      checked={c === "All pieces" ? !filters.category : filters.category === c}
                      onChange={() => {
                        if (c === "All pieces") {
                          const { category, ...rest } = filters;
                          navigate({ to: ".", search: rest });
                        } else update({ category: c });
                      }}
                    />
                    {c}
                  </label>
                ))}
              </div>
            </div>
            <div className="filter-group">
              <h3>Price range</h3>
              <Slider
                aria-label="Maximum price"
                min={400}
                max={5000}
                step={100}
                value={[filters.max ?? 5000]}
                onValueChange={(v) => update({ max: v[0] ?? 5000 })}
              />
              <span>Up to {formatPrice(filters.max ?? 5000)}</span>
            </div>
            <div className="filter-group">
              <h3>Availability</h3>
              <label>
                <input
                  type="checkbox"
                  checked={filters.available ?? false}
                  onChange={(e) => update({ available: e.target.checked })}
                />
                In stock only
              </label>
            </div>
            <button className="text-link" onClick={() => navigate({ to: ".", search: {} })}>
              Clear all filters
            </button>
          </aside>
          <div>
            <div className="catalogue-toolbar">
              <input
                className="field"
                aria-label="Search collection"
                placeholder="Search for something beautiful…"
                value={filters.q ?? ""}
                onChange={(e) => update({ q: e.target.value })}
              />
              <span>{results.length} beautiful pieces</span>
              <div>
                <Choice
                  label="Sort products"
                  value={filters.sort ?? "featured"}
                  onChange={(sort) => update({ sort })}
                  options={[
                    { value: "featured", label: "Featured" },
                    { value: "newest", label: "Newest" },
                    { value: "low", label: "Price: Low to High" },
                    { value: "high", label: "Price: High to Low" },
                    { value: "bestselling", label: "Bestselling" },
                  ]}
                />
              </div>
            </div>
            {results.length ? (
              <>
                <ProductGrid products={results.slice(0, limit)} />
                <div className="load-more">
                  <p>
                    Showing {Math.min(limit, results.length)} of {results.length} pieces
                  </p>
                  {limit < results.length && (
                    <button className="button outline" onClick={() => update({ limit: limit + 9 })}>
                      Discover more pieces
                    </button>
                  )}
                </div>
              </>
            ) : (
              <Empty
                title="A little too elusive"
                description="Try another search or adjust your filters to find your perfect piece."
              />
            )}
          </div>
        </div>
      </div>
    </>
  );
}
