import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { images } from "@/data/products";
import { PageHeading, Reveal } from "@/components/jewel/common";
import { metadata } from "@/lib/metadata";
export const Route = createFileRoute("/about")({
  head: () =>
    metadata(
      "Our Story — JewelFlow",
      "Beautiful imitation jewellery, thoughtfully designed to celebrate your personal style.",
      images.editorial,
    ),
  component: About,
});
function About() {
  return (
    <>
      <PageHeading
        eyebrow="THE HEART OF JEWELFLOW"
        title="Beautifully made. Unmistakably you."
        description="Not just jewellery. A feeling."
      />
      <section className="about-hero">
        <Reveal>
          <img
            src={images.editorial}
            alt="Gold and pearl jewellery styled for everyday elegance"
            fetchPriority="high"
            width={1152}
            height={1440}
          />
        </Reveal>
        <Reveal>
          <span className="eyebrow">OUR STORY, YOUR EXPRESSION</span>
          <h2>
            Designed to celebrate
            <br />
            <em>your style.</em>
          </h2>
          <p>
            We believe that beauty belongs in the everyday. In quiet mornings, spontaneous plans,
            meaningful celebrations — and the moments in between.
          </p>
          <p>
            JewelFlow is a single-brand collection of imitation jewellery for people who love to
            express their individuality. We bring timeless design and modern ease together, without
            putting a little luxury out of reach.
          </p>
          <p>
            Thoughtfully curated. Beautifully worn. Each piece is an invitation to celebrate
            yourself, just as you are.
          </p>
          <Link className="button mt-5" to="/shop">
            Find your little luxury <ArrowRight size={16} />
          </Link>
          <p className="demo-note">Illustrative brand story for the JewelFlow frontend demo.</p>
        </Reveal>
      </section>
      <section className="promotion">
        <span className="eyebrow">OUR PROMISE</span>
        <h2>
          A little luxury. <em>A lot of heart.</em>
        </h2>
        <p>Timeless designs · Thoughtful details · Beautifully within reach</p>
      </section>
    </>
  );
}
