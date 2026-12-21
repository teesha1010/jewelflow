import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeading } from "@/components/jewel/common";
import { metadata } from "@/lib/metadata";
const titles: Record<string, string> = {
  shipping: "Shipping & delivery",
  returns: "Returns & exchanges",
  care: "Jewellery care",
  contact: "We’re here for you",
  privacy: "Privacy policy",
  terms: "Terms & conditions",
};
export const Route = createFileRoute("/policies/$slug")({
  head: ({ params }) =>
    metadata(
      `${titles[params.slug] ?? "Customer care"} — JewelFlow`,
      "Helpful information for the JewelFlow demo storefront.",
    ),
  component: Policy,
});
function Policy() {
  const { slug } = Route.useParams();
  return (
    <>
      <PageHeading
        eyebrow="A LITTLE HELP, WITH LOVE"
        title={titles[slug] ?? "Customer care"}
        description="Illustrative information for this frontend demonstration."
      />
      <article className="policy-content">
        {slug === "shipping" ? (
          <>
            <h2>Beautiful things, thoughtfully delivered.</h2>
            <p>
              Demo shipping is complimentary for orders of ₹1,499 or more. For smaller orders, the
              illustrative delivery charge is ₹79. Estimated delivery is 3–5 business days after
              dispatch.
            </p>
            <p>
              The PIN code checker demonstrates delivery availability with valid six-digit Indian
              PIN codes. It does not check a real courier network.
            </p>
          </>
        ) : slug === "returns" ? (
          <>
            <h2>A little peace of mind.</h2>
            <p>
              Our sample policy allows returns of unworn jewellery in original packaging within 7
              days of delivery. Earrings and personalised items may have different eligibility in a
              real store.
            </p>
            <p>
              This is not a legally approved return policy. Actual return terms must be supplied
              before launching a real shop.
            </p>
          </>
        ) : slug === "care" ? (
          <>
            <h2>Keep your little luxury beautiful.</h2>
            <p>
              Put jewellery on after applying perfume or skincare. Keep it away from water, harsh
              chemicals and prolonged humidity. Wipe gently with a soft dry cloth and store each
              piece in a separate pouch.
            </p>
            <p>Our pieces are imitation jewellery with gold-tone plating, not solid gold.</p>
          </>
        ) : slug === "contact" ? (
          <>
            <h2>Let’s stay in touch.</h2>
            <p>
              For this demo, contact details have not been provided. The sample footer email
              hello@example.com is a placeholder, not a monitored JewelFlow address.
            </p>
            <p>Customer care hours and the real business address will be added when supplied.</p>
            <Link className="text-link" to="/account/$section" params={{ section: "orders" }}>
              Find a demo order
            </Link>
          </>
        ) : slug === "privacy" ? (
          <>
            <h2>Your information, handled thoughtfully.</h2>
            <p>
              This frontend demo stores non-sensitive shopping bag, wishlist, catalogue and coupon
              state in your browser. Passwords and payment details are never stored. Delivery
              details and demo account information stay in memory and clear when you refresh.
            </p>
            <p>
              Images and web fonts load from their respective hosting services. This sample copy is
              not a final legal privacy policy.
            </p>
          </>
        ) : (
          <>
            <h2>A beautiful demonstration.</h2>
            <p>
              JewelFlow is a frontend shopping demonstration. Prices, products, reviews, customer
              details, policies and promotions are illustrative. No real payments are taken, no
              purchases are fulfilled, and no actual customer accounts are created.
            </p>
            <p>
              Final terms and business policies must be reviewed before using this design for real
              commerce.
            </p>
          </>
        )}
        <Link className="button mt-6" to="/shop">
          Back to the collection
        </Link>
      </article>
    </>
  );
}
