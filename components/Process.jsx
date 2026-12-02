"use client";
import { useRef, useState } from "react";
import { FAQS, REVIEWS, STEPS, img } from "@/lib/data";
import {
  BrownieSliceDoodle,
  ChevronIcon,
  CookieDoodle,
  CupcakeGlyph,
  SkySquiggle,
  SprinklesDoodle,
  SwirlDoodle,
} from "@/components/Doodles";

export default function Process() {
  const [open, setOpen] = useState(null);
  const drawers = useRef([]);
  const featuredQuote = REVIEWS[0];

  return (
    <section id="how-to-order" className="process-section band-space">
      <div className="container">
        <div className="collage-header">
          <div className="collage-title-block">
            <h2 className="section-h2">
              How
              <span className="collage-cookie-inline" aria-hidden="true">
                <CookieDoodle stroke="#FFFFFF" size={28} />
              </span>
              Pre-Ordering Works
              <SkySquiggle className="collage-squiggle" />
            </h2>
          </div>

          <a href="#contact" className="btn-blob">
            Start Pre-Order
          </a>
        </div>

        <ol className="collage-stage">
          {/* Piece 1: Peach squircle */}
          <li className="collage-piece squircle squircle--peach collage-peach">
            <CookieDoodle className="collage-peach-doodle" size={44} />
            <img
              className="cutout-img collage-peach-img"
              src="/assest/cutouts/oreo-brownies.png"
              alt="Bombshell Oreo brownies stack"
              loading="lazy"
            />
            <span className="collage-step-num">{STEPS[0].n}</span>
            <h3>{STEPS[0].title}</h3>
            <p>{STEPS[0].text}</p>
          </li>

          {/* Piece 2: Small green square */}
          <li className="collage-piece" aria-hidden="true">
            <div className="collage-green-sq">
              <img
                src={img("Tin Can Chocolate Dream Cake Filipino Recipe.jpeg")}
                alt=""
                loading="lazy"
              />
              <span className="collage-green-badge">
                <CupcakeGlyph />
              </span>
            </div>
          </li>

          {/* Piece 3: Brown squircle card */}
          <li className="collage-piece squircle squircle--brown collage-brown">
            <div>
              <span className="collage-brown-accent">{STEPS[1].n} &middot; 24–48 HRS</span>
              <h3>{STEPS[1].title}</h3>
            </div>
            <p>{STEPS[1].text}</p>
            <div className="collage-brown-bottom">
              <SwirlDoodle stroke="#F4EDE7" size={44} />
              <img
                className="cutout-img collage-brown-img"
                src="/assest/cutouts/blonde-brownies.png"
                alt=""
                loading="lazy"
              />
            </div>
          </li>

          {/* Piece 4: Yellow squircle + mascot + featured quote */}
          <li className="collage-col-right">
            <div className="collage-piece squircle squircle--yellow collage-yellow">
              <span className="sticker sticker--green sticker--sm collage-yellow-sticker" aria-hidden="true">
                GIFT-READY
              </span>
              <BrownieSliceDoodle className="collage-yellow-doodle-l" size={40} />
              <SprinklesDoodle className="collage-yellow-doodle-r" />
              <img
                className="cutout-img collage-yellow-img"
                src="/assest/cutouts/shafa-seal.png"
                alt="Shafa's Dessert House baker emblem"
                loading="lazy"
              />
              <span className="collage-step-num">{STEPS[2].n}</span>
              <h3>{STEPS[2].title}</h3>
              <p>{STEPS[2].text}</p>
            </div>

            <blockquote className="collage-quote">
              <span className="collage-quote-mark" aria-hidden="true">&ldquo;</span>
              <div>
                <p>{featuredQuote.quote}</p>
                <footer>&mdash; {featuredQuote.name}</footer>
              </div>
            </blockquote>
          </li>
        </ol>

        <div className="savor-card">
          <div className="savor-text">
            <h3>How to Savor Your Treats for Maximum Pleasure</h3>
            <p>
              Brownies and artisanal cakes taste vastly different based on how they are enjoyed. Here is our secret guide
              to getting that warm, gooey restaurant-quality texture at home!
            </p>
          </div>

          <div className="savor-accordion">
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              return (
                <div className={`accordion-block ${isOpen ? "is-open" : ""}`} key={f.q}>
                  <button
                    type="button"
                    className={`accordion-btn ${isOpen ? "active" : ""}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-drawer-${i}`}
                    id={`faq-button-${i}`}
                  >
                    <span>{f.q}</span>
                    <span className="accordion-chevron" aria-hidden="true">
                      <ChevronIcon size={14} direction="down" />
                    </span>
                  </button>
                  <div
                    id={`faq-drawer-${i}`}
                    className="accordion-drawer"
                    role="region"
                    aria-labelledby={`faq-button-${i}`}
                    ref={(el) => (drawers.current[i] = el)}
                    style={{ maxHeight: isOpen ? drawers.current[i]?.scrollHeight : 0 }}
                  >
                    <p>{f.a}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
