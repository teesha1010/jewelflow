import { createFileRoute } from "@tanstack/react-router";
import { useStore } from "@/components/jewel/store";
import { Empty, PageHeading, ProductGrid } from "@/components/jewel/common";
import { metadata } from "@/lib/metadata";
export const Route = createFileRoute("/wishlist")({
  head: () =>
    metadata(
      "Your Wishlist — JewelFlow",
      "Keep your favourite jewellery pieces close. Beautiful things are worth remembering.",
    ),
  component: Wishlist,
});
function Wishlist() {
  const s = useStore();
  const products = s.products.filter((p) => p.active && s.wishlist.includes(p.id));
  return (
    <>
      <PageHeading
        eyebrow="PIECES CLOSE TO YOUR HEART"
        title="Your little wish list"
        description={`${products.length} beautiful ${products.length === 1 ? "piece" : "pieces"}, saved just for you.`}
      />
      <div className="page-content">
        {products.length ? (
          <ProductGrid products={products} />
        ) : (
          <Empty
            title="A little room for your favourites"
            description="Tap the heart on any piece to keep it close. Your next favourite is waiting."
          />
        )}
      </div>
    </>
  );
}
