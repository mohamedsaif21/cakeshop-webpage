"use client";
import { useRef } from "react";
import { GALLERY, PRODUCTS, img } from "@/lib/data";
import { useUI } from "./UIProvider";
import { ChevronIcon } from "@/components/Doodles";
import { formatPrice } from "@/lib/whatsapp";

const PRICE_BY_FILE = Object.fromEntries(
  PRODUCTS.map((p) => [p.image, p.portions?.[0]?.price ?? null])
);

export default function Gallery() {
  const { openLightbox } = useUI();
  const stripRef = useRef(null);

  const scrollStrip = (dir) => {
    const track = stripRef.current;
    if (!track) return;
    const card = track.querySelector(".gallery-card");
    const step = card ? card.getBoundingClientRect().width + 24 : 320;
    track.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section id="gallery" className="gallery-section band-space">
      <div className="container">
        <div className="gallery-head">
          <h2 className="section-h2">Our Culinary Gallery</h2>
        </div>

        <div className="gallery-strip-shell">
          <button
            type="button"
            className="arrow-btn carousel-arrow carousel-arrow--prev"
            aria-label="Previous gallery creations"
            onClick={() => scrollStrip(-1)}
          >
            <ChevronIcon size={18} direction="left" />
          </button>

          <div className="gallery-strip" ref={stripRef}>
            {GALLERY.map((g) => {
              const startingPrice = PRICE_BY_FILE[g.file];
              return (
                <button
                  type="button"
                  className="gallery-card"
                  key={g.file}
                  onClick={() => openLightbox(img(g.file), g.title, g.desc)}
                  aria-label={`View details for ${g.tile}`}
                >
                  <span className="gallery-photo-wrap">
                    <img src={img(g.file)} alt={g.tile} loading="lazy" />
                  </span>
                  <span className="gallery-meta">
                    <span className="gallery-meta-top">
                      <span className="gallery-card-title">{g.tile}</span>
                      {startingPrice ? (
                        <span className="gallery-card-price">{formatPrice(startingPrice)}</span>
                      ) : null}
                    </span>
                    <span className="gallery-card-desc">{g.desc}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className="arrow-btn carousel-arrow carousel-arrow--next"
            aria-label="Next gallery creations"
            onClick={() => scrollStrip(1)}
          >
            <ChevronIcon size={18} direction="right" />
          </button>
        </div>

        <a href="#menu" className="gallery-cta-link">
          <span>Explore menu and start ordering</span>
          <span aria-hidden="true">&rarr;</span>
        </a>
      </div>
    </section>
  );
}
