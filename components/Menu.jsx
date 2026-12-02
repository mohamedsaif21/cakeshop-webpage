"use client";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCart } from "@/components/CartProvider";
import { FILTERS, PRODUCTS, img } from "@/lib/data";
import {
  MAX_QUANTITY,
  MIN_QUANTITY,
  calculateOrderTotal,
  clampQuantity,
  formatPrice,
} from "@/lib/whatsapp";
import {
  BagIcon,
  BrownieSliceDoodle,
  ChevronIcon,
  CookieDoodle,
  SprinklesDoodle,
  SwirlDoodle,
  WheatDoodle,
} from "@/components/Doodles";

const SQUIRCLE_PALETTE = [
  "squircle--orange",
  "squircle--sky",
  "squircle--yellow",
  "squircle--peach",
  "squircle--sky",
  "squircle--yellow",
  "squircle--orange",
  "squircle--peach",
  "squircle--sky",
];

function CardDoodle({ index }) {
  const kind = index % 4;
  if (kind === 0) return <CookieDoodle className="product-card-doodle" size={46} />;
  if (kind === 1) return <SwirlDoodle className="product-card-doodle" size={44} />;
  if (kind === 2) return <BrownieSliceDoodle className="product-card-doodle" size={46} />;
  return <WheatDoodle className="product-card-doodle" size={42} />;
}

function ProductCard({ p, index }) {
  const [idx, setIdx] = useState(0);
  const [quantity, setQuantity] = useState(MIN_QUANTITY);
  const { addProduct } = useCart();
  const portion = p.portions[idx];
  const single = p.portions.length === 1;
  const featured = p.id === "sampler";
  const soldOut = p.status === "soldout";
  const quantityId = `quantity-${p.id}`;
  const unitPrice = formatPrice(portion.price);
  const total = formatPrice(calculateOrderTotal(portion.price, quantity));
  const bgClass = SQUIRCLE_PALETTE[index % SQUIRCLE_PALETTE.length];

  return (
    <article className={`product-card ${featured ? "is-featured" : ""}`}>
      <div className={`squircle ${bgClass} product-squircle`}>
        <CardDoodle index={index} />
        <SprinklesDoodle className="product-card-sprinkles" />
        {p.cutout ? (
          <img
            className="cutout-img product-thumbnail-img"
            src={p.cutout}
            alt={p.title}
            loading="lazy"
          />
        ) : (
          <img
            className="product-thumbnail-framed"
            src={img(p.image)}
            alt={p.title}
            loading="lazy"
          />
        )}
      </div>

      <div className="product-info">
        <h3 className="product-name">{p.title}</h3>

        {featured && p.detailImage && (
          <img
            className="product-detail-image"
            src={p.detailImage}
            alt={p.detailAlt || p.title}
            width={p.detailWidth}
            height={p.detailHeight}
            loading="lazy"
          />
        )}

        <div className="portion-tabs" role="group" aria-label={`Choose portion for ${p.title}`}>
          {p.portions.map((o, i) => (
            <button
              key={o.label}
              type="button"
              className={`portion-tab ${i === idx ? "active" : ""} ${single ? "portion-tab--full" : ""}`}
              aria-pressed={i === idx}
              disabled={soldOut}
              onClick={() => setIdx(i)}
            >
              <span className="portion-tab-title">{o.short}</span>
              <span className="portion-tab-note">
                {o.pcs} <span aria-hidden="true">·</span> {formatPrice(o.price)}
              </span>
            </button>
          ))}
        </div>

        <div className="product-controls">
          <div className="quantity-field">
            <span className="control-label" id={quantityId}>Qty</span>
            <div className="quantity-stepper" role="group" aria-labelledby={quantityId}>
              <button
                type="button"
                onClick={() => setQuantity(clampQuantity(quantity - 1))}
                disabled={soldOut || quantity <= MIN_QUANTITY}
                aria-label={`Decrease quantity for ${p.title}`}
              >
                −
              </button>
              <input
                type="number"
                min={MIN_QUANTITY}
                max={MAX_QUANTITY}
                value={quantity}
                onChange={(event) => setQuantity(clampQuantity(event.target.value))}
                disabled={soldOut}
                aria-label={`Quantity for ${p.title}`}
                inputMode="numeric"
              />
              <button
                type="button"
                onClick={() => setQuantity(clampQuantity(quantity + 1))}
                disabled={soldOut || quantity >= MAX_QUANTITY}
                aria-label={`Increase quantity for ${p.title}`}
              >
                +
              </button>
            </div>
          </div>
          <div className="order-total" aria-live="polite">
            <span className="price-caption">Total &middot; {quantity} &times; {unitPrice}</span>
            <span className="total-amount" key={`${portion.price}-${quantity}`}>{total}</span>
          </div>
        </div>

        <button
          type="button"
          className="btn-blob btn-blob--sm btn-add-cart"
          onClick={() => addProduct(p, idx, quantity)}
          disabled={soldOut}
        >
          <BagIcon size={17} />
          <span>Add to Order</span>
        </button>
      </div>
    </article>
  );
}

export default function Menu() {
  const [cat, setCat] = useState("all");
  const [chipOrder, setChipOrder] = useState(() => FILTERS.map((f) => f.key).concat("eggless"));
  const [chipsPaused, setChipsPaused] = useState(false);
  const carouselRef = useRef(null);
  const chipRefs = useRef({});
  const chipRects = useRef({});
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0 });

  const chipMap = useMemo(() => {
    const counts = {};
    for (const f of FILTERS) {
      counts[f.key] = f.key === "all"
        ? PRODUCTS.length
        : PRODUCTS.filter((p) => p.categories.includes(f.key)).length;
    }
    return {
      all: { key: "all", label: "All Treats", count: counts.all, colorClass: "chip--all", filterKey: "all" },
      brownies: { key: "brownies", label: "Fudgy Brownies", count: counts.brownies, colorClass: "chip--brownies", filterKey: "brownies" },
      blondies: { key: "blondies", label: "Blonde Brownies", count: counts.blondies, colorClass: "chip--blondies", filterKey: "blondies" },
      cakes: { key: "cakes", label: "Dream Cakes", count: counts.cakes, colorClass: "chip--cakes", filterKey: "cakes" },
      sampler: { key: "sampler", label: "Tasting Boxes", count: counts.sampler, colorClass: "chip--sampler", filterKey: "sampler" },
      eggless: { key: "eggless", label: "Eggless Ready", count: PRODUCTS.length, colorClass: "chip--eggless", filterKey: "all" },
    };
  }, []);

  const visible = useMemo(
    () => PRODUCTS.filter((p) => cat === "all" || p.categories.includes(cat)),
    [cat]
  );

  useEffect(() => {
    if (chipsPaused) return undefined;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (reduced) return undefined;

    const timer = setInterval(() => {
      // Snapshot current positions for FLIP
      const rects = {};
      for (const key of Object.keys(chipRefs.current)) {
        const el = chipRefs.current[key];
        if (el) rects[key] = el.getBoundingClientRect();
      }
      chipRects.current = rects;

      setChipOrder((prev) => {
        const next = [...prev];
        const i = Math.floor(Math.random() * (next.length - 1)) + 1;
        const j = i === next.length - 1 ? 1 : i + 1;
        [next[i], next[j]] = [next[j], next[i]];
        return next;
      });
    }, 3800);

    return () => clearInterval(timer);
  }, [chipsPaused]);

  useLayoutEffect(() => {
    const prevRects = chipRects.current;
    if (!Object.keys(prevRects).length) return;
    chipRects.current = {};

    for (const key of Object.keys(prevRects)) {
      const el = chipRefs.current[key];
      const oldBox = prevRects[key];
      if (!el || !oldBox) continue;
      const newBox = el.getBoundingClientRect();
      const dx = oldBox.left - newBox.left;
      const dy = oldBox.top - newBox.top;
      if (dx || dy) {
        el.animate(
          [
            { transform: `translate(${dx}px, ${dy}px)` },
            { transform: "translate(0, 0)" },
          ],
          { duration: 480, easing: "cubic-bezier(0.34, 1.56, 0.64, 1)" }
        );
      }
    }
  }, [chipOrder]);

  useEffect(() => {
    if (carouselRef.current) {
      carouselRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".product-card", {
          y: 22,
          autoAlpha: 0,
          duration: 0.55,
          ease: "power3.out",
          stagger: 0.06,
          scrollTrigger: {
            trigger: carouselRef.current,
            start: "top 88%",
            once: true,
          },
        });
      }, carouselRef);
      return () => ctx.revert();
    });
    ScrollTrigger.refresh();
    return () => mm.revert();
  }, [cat]);

  const scrollCarousel = (dir) => {
    const track = carouselRef.current;
    if (!track) return;
    const card = track.querySelector(".product-card");
    const step = card ? card.getBoundingClientRect().width + 40 : 380;
    track.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const onPointerDown = (e) => {
    if (e.target.closest("button, input, a")) return;
    const track = carouselRef.current;
    if (!track) return;
    dragState.current = { active: true, startX: e.clientX, scrollLeft: track.scrollLeft };
  };

  const onPointerMove = (e) => {
    if (!dragState.current.active || !carouselRef.current) return;
    const dx = e.clientX - dragState.current.startX;
    carouselRef.current.scrollLeft = dragState.current.scrollLeft - dx;
  };

  const onPointerUp = () => {
    dragState.current.active = false;
  };

  return (
    <section id="menu" className="menu-section band-space">
      <div className="container">
        <header className="menu-top-row">
          <div>
            <h2 className="section-h2 section-h2--med">
              Our Signature Creations
            </h2>
            <p className="body-copy menu-sub">
              Small-batch brownies, blondies and celebration cakes, made with real butter and finished by hand.
            </p>
          </div>

          <div
            className="chips-stage"
            onMouseEnter={() => setChipsPaused(true)}
            onMouseLeave={() => setChipsPaused(false)}
            onFocus={() => setChipsPaused(true)}
            onBlur={() => setChipsPaused(false)}
          >
            <div className="menu-filter-nav" role="group" aria-label="Filter menu by category">
              {chipOrder.map((key) => {
                const chip = chipMap[key];
                const isPressed = key === "eggless" ? false : cat === chip.filterKey;
                return (
                  <button
                    key={chip.key}
                    ref={(el) => { chipRefs.current[chip.key] = el; }}
                    type="button"
                    className={`chip ${chip.colorClass} ${isPressed ? "active" : ""}`}
                    aria-pressed={isPressed}
                    onClick={() => setCat(chip.filterKey)}
                  >
                    <span>{chip.label}</span>
                    <span className="chip-count">{chip.count}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </header>

        <div className="carousel-shell">
          <button
            type="button"
            className="arrow-btn carousel-arrow carousel-arrow--prev"
            aria-label="Previous treats"
            onClick={() => scrollCarousel(-1)}
          >
            <ChevronIcon size={18} direction="left" />
          </button>

          <div
            id="menu-grid"
            className="menu-carousel"
            aria-live="polite"
            ref={carouselRef}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerLeave={onPointerUp}
          >
            {visible.map((p, i) => (
              <ProductCard key={p.id} p={p} index={i} />
            ))}
          </div>

          <button
            type="button"
            className="arrow-btn carousel-arrow carousel-arrow--next"
            aria-label="Next treats"
            onClick={() => scrollCarousel(1)}
          >
            <ChevronIcon size={18} direction="right" />
          </button>
        </div>
      </div>
    </section>
  );
}
