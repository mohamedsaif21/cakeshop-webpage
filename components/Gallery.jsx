"use client";
import { GALLERY, img } from "@/lib/data";
import { useUI } from "./UIProvider";

export default function Gallery() {
  const { openLightbox } = useUI();

  return (
    <section id="gallery" className="gallery-section band-space">
      <div className="container">
        <div className="gallery-head">
          <h2 className="section-h2">Our Culinary Gallery</h2>
          <span className="sticker sticker--sky sticker--sm" aria-hidden="true">
            Tap Any Creation
          </span>
        </div>

        <div className="gallery-mosaic">
          {GALLERY.map((g, i) => (
            <button
              type="button"
              className="mosaic-tile"
              key={g.file}
              onClick={() => openLightbox(img(g.file), g.title, g.desc)}
              aria-label={`View details for ${g.tile}`}
            >
              <span className={`mosaic-backing mosaic-backing--${i % 8}`} aria-hidden="true"></span>
              <span className="mosaic-frame">
                <img src={img(g.file)} alt="" loading="lazy" />
              </span>
              <span className="tile-overlay">
                <span className="tile-title">{g.tile}</span>
                <span className="tile-sub">View Details</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
