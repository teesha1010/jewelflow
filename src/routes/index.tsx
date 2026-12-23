import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Search,
  Sparkles,
} from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { images, categories } from "@/data/products";
import { useStore } from "@/components/jewel/store";
import { ProductGrid, Reveal, SectionTitle, Stars } from "@/components/jewel/common";
import { Newsletter } from "@/components/jewel/layout";
import { metadata } from "@/lib/metadata";
export const Route = createFileRoute("/")({
  head: () =>
    metadata(
      "JewelFlow — Everyday. Extraordinary.",
      "Discover beautiful imitation jewellery for your everyday moments and special occasions.",
      images.editorial,
    ),
  component: Home,
});
function Home() {
  const s = useStore();
  const navigate = Route.useNavigate();
  const [search, setSearch] = useState("");
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 65]);
  const [quote, setQuote] = useState(0);
  const quotes = [
    {
      name: "Ananya S.",
      city: "Mumbai",
      text: "The kind of jewellery that makes you feel a little more you. My pearl earrings have become my everyday favourites.",
    },
    {
      name: "Meera P.",
      city: "Ahmedabad",
      text: "So beautifully detailed, and even lovelier in person. Every piece feels special without saving it for a special occasion.",
    },
    {
      name: "Riya K.",
      city: "Bengaluru",
      text: "I wore the gold necklace to a wedding and then to coffee the next day. That is exactly the little luxury I was looking for.",
    },
  ];
  const current = quotes[quote] ?? quotes[0]!;
  return (
    <>
      <section className="hero" ref={ref}>
        <div className="hero-copy">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="eyebrow">
              <span className="tiny-line" /> A LITTLE LUXURY. A LOT OF YOU.
            </span>
            <h1>
              Jewellery that makes
              <br />
              every moment
              <br />
              <em>beautiful.</em>
            </h1>
            <p>
              Timeless elegance, thoughtfully designed for your
              <br className="desktop-break" /> everyday moments and special occasions.
            </p>
            <div className="hero-actions">
              <Link to="/shop" className="button">
                Explore the collection <ArrowRight size={16} />
              </Link>
              <Link to="/shop" search={{ sort: "newest" }} className="text-link">
                Discover new arrivals <ArrowUpRight size={15} />
              </Link>
            </div>
            <div className="hero-proof">
              <span className="mini-avatars">
                <i>A</i>
                <i>M</i>
                <i>R</i>
              </span>
              <div>
                <Stars />
                <span>Loved by 2,000+ jewellery lovers</span>
              </div>
            </div>
          </motion.div>
          <span className="hero-caption">THOUGHTFULLY CURATED. BEAUTIFULLY YOU.</span>
        </div>
        <div className="hero-visual">
          <motion.img
            style={{ y }}
            initial={{ scale: 1.08 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            src={images.editorial}
            alt="A woman wearing gold and pearl JewelFlow jewellery in warm sunlight"
            fetchPriority="high"
            width={1152}
            height={1440}
          />
          <div className="image-caption">
            <span>THE EVERYDAY ELEGANCE EDIT</span>
            <span>01 — 26</span>
          </div>
          <Link to="/product/$id" params={{ id: "1" }} className="hero-product">
            <span>
              A touch of gold.
              <br />
              <em>A world of difference.</em>
            </span>
            <ArrowUpRight size={22} />
          </Link>
          <span className="hero-seal">
            MADE TO
            <br />
            BE CHERISHED <Sparkles size={16} />
          </span>
        </div>
      </section>
      <div className="brand-ribbon">
        <span>TIMELESS BY DESIGN</span>
        <i>✧</i>
        <span>EFFORTLESSLY YOU</span>
        <i>✧</i>
        <span>EVERYDAY LUXURY</span>
        <i>✧</i>
        <span>BEAUTIFULLY WITHIN REACH</span>
        <i>✧</i>
        <span>MADE FOR YOUR MOMENTS</span>
      </div>
      <section className="discovery-section" aria-labelledby="discovery-title">
        <motion.div
          className="discovery-panel"
          initial={{ y: 12 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="discovery-heading">
            <span className="discovery-symbol" aria-hidden="true">
              <Sparkles size={25} strokeWidth={1.2} />
            </span>
            <div>
              <span className="eyebrow">YOUR NEXT LITTLE OBSESSION</span>
              <h2 id="discovery-title">
                Find your <em>golden moment.</em>
              </h2>
              <p>A favourite waiting to be found. What speaks to you?</p>
            </div>
            <span className="discovery-note">
              CURATED WITH LOVE
              <br />
              WORN YOUR WAY
            </span>
          </div>
          <form
            role="search"
            aria-label="Find jewellery"
            className="discovery-search"
            onSubmit={(event) => {
              event.preventDefault();
              void navigate({ to: "/shop", search: search.trim() ? { q: search.trim() } : {} });
            }}
          >
            <Search size={22} strokeWidth={1.5} aria-hidden="true" />
            <input
              id="homepage-search"
              type="search"
              aria-label="Search jewellery"
              placeholder="Try pearl earrings, gold rings, necklaces…"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            <button type="submit" className="button">
              Find my favourite <ArrowRight size={17} />
            </button>
          </form>
          <div className="discovery-suggestions">
            <span>Or explore</span>
            {["Earrings", "Necklaces", "Rings", "Jewellery Sets"].map((category) => (
              <Link key={category} to="/shop" search={{ category }} className="discovery-chip">
                {category}
                <ArrowUpRight size={12} />
              </Link>
            ))}
          </div>
        </motion.div>
      </section>
      <section className="section categories-section">
        <Reveal>
          <SectionTitle
            eyebrow="FIND YOUR FAVOURITES"
            title="A little something for every you."
            description="From everyday essentials to occasion-worthy statements."
          />
        </Reveal>
        <div className="category-grid">
          {categories.map((c, i) => {
            const ids = ["1", "5", "9", "13", "15", "17"];
            const p = s.products.find((p) => p.id === ids[i]);
            return (
              <Reveal key={c}>
                <Link className="category-card" to="/shop" search={{ category: c }}>
                  <div>
                    <motion.img
                      src={p?.image}
                      alt={c}
                      loading="lazy"
                      initial={{ scale: 1.12 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, delay: i * 0.05 }}
                    />
                  </div>
                  <h3>
                    {c} <ArrowUpRight size={15} />
                  </h3>
                  <span>
                    {
                      [
                        "Small details. Big impressions.",
                        "Close to your heart.",
                        "Your signature, in gold.",
                        "A timeless kind of beauty.",
                        "Little luxuries, on repeat.",
                        "Beautifully together.",
                      ][i]
                    }
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>
      <section className="section arrivals-section">
        <Reveal>
          <SectionTitle
            eyebrow="JUST ARRIVED, ALREADY LOVED"
            title="New little luxuries."
            description="Fresh finds to fall in love with. And wear on repeat."
            sort="newest"
          />
        </Reveal>
        <ProductGrid products={s.products.filter((p) => p.active).slice(0, 4)} />
      </section>
      <section className="editorial-section">
        <Reveal className="editorial-image">
          <motion.img
            src={images.stillLife}
            alt="Gold jewellery and pearls arranged on silk and travertine"
            loading="lazy"
            initial={{ scale: 1.1 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
          />
          <span className="editorial-image-label">THE GOLDEN HOUR COLLECTION</span>
        </Reveal>
        <Reveal className="editorial-copy">
          <span className="eyebrow">THE ART OF EVERYDAY ELEGANCE</span>
          <h2>
            Elegance in
            <br />
            <em>every detail.</em>
          </h2>
          <p>
            Pieces that speak softly, but say so much.
            <br />
            Explore thoughtfully curated designs that bring
            <br />a little sophistication to your everyday style.
          </p>
          <Link className="button" to="/shop" search={{ category: "Necklaces" }}>
            Explore the collection <ArrowRight size={16} />
          </Link>
          <span className="editorial-footnote">NOT JUST JEWELLERY. A FEELING.</span>
        </Reveal>
      </section>
      <section className="section">
        <SectionTitle
          eyebrow="YOUR MOST-LOVED PIECES"
          title="Beautiful for a reason."
          description="The favourites you keep coming back to."
          sort="bestselling"
        />
        <ProductGrid products={s.products.filter((p) => p.active && p.stock > 0).slice(4, 8)} />
      </section>
      <section className="story-section">
        <Reveal className="story-copy">
          <span className="eyebrow">OUR STORY, YOUR EXPRESSION</span>
          <h2>
            Designed to
            <br />
            celebrate <em>your style.</em>
          </h2>
          <p>
            We believe beautiful jewellery is not just for special occasions. It’s for the coffee
            dates, the big dreams, the little wins — and all the moments that make you, you.
          </p>
          <p>
            JewelFlow brings thoughtfully crafted imitation jewellery within reach. Beautifully
            made. Effortlessly worn. Always personal.
          </p>
          <Link to="/about" className="text-link">
            Get to know JewelFlow <ArrowUpRight size={16} />
          </Link>
        </Reveal>
        <Reveal className="story-image">
          <motion.img
            src={images.editorial}
            alt="The personal beauty of gold and pearl jewellery"
            loading="lazy"
            initial={{ scale: 1.1 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
          />
          <span>BEAUTY IS IN THE WAY YOU WEAR IT.</span>
        </Reveal>
      </section>
      <section className="promotion">
        <span className="eyebrow">A LITTLE TREAT, JUST FOR YOU</span>
        <h2>
          Little details. <em>Beautiful moments.</em>
        </h2>
        <p>
          Enjoy 10% off your first order with code <strong>WELCOME10</strong>.
        </p>
        <Link to="/shop" className="button">
          Find your little luxury <ArrowRight size={16} />
        </Link>
        <span className="promo-flower">✳</span>
      </section>
      <section className="testimonial-section">
        <span className="eyebrow">LOVE, FROM OUR COMMUNITY</span>
        <h2>
          Beautiful pieces. <em>Happy hearts.</em>
        </h2>
        <Stars />
        <motion.blockquote
          key={quote}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          “{current.text}”
        </motion.blockquote>
        <p>
          {current.name} <span>· {current.city}</span>
        </p>
        <div className="testimonial-controls">
          <button aria-label="Previous testimonial" onClick={() => setQuote((quote + 2) % 3)}>
            <ChevronLeft size={17} />
          </button>
          {quotes.map((_, i) => (
            <button
              key={i}
              aria-label={`Show testimonial ${i + 1}`}
              aria-pressed={i === quote}
              className={`dot ${i === quote ? "selected" : ""}`}
              onClick={() => setQuote(i)}
            />
          ))}
          <button aria-label="Next testimonial" onClick={() => setQuote((quote + 1) % 3)}>
            <ChevronRight size={17} />
          </button>
        </div>
      </section>
      <section className="newsletter-section">
        <span className="eyebrow">LET’S STAY A LITTLE CLOSER</span>
        <h2>
          A little elegance <em>in your inbox.</em>
        </h2>
        <p>Be the first to discover new collections, thoughtful stories and exclusive treats.</p>
        <Newsletter />
        <small>Only beautiful things. We promise.</small>
      </section>
    </>
  );
}
