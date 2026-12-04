"use client";
import { useEffect, useState } from "react";
import { img } from "@/lib/data";
import { SignalArcsDoodle, WheatDoodle } from "@/components/Doodles";

const SLIDES = [
  {
    kicker: "Why Shafa's · Small-Batch Mastery",
    title: "Baked Fresh to Order",
    text: "Never stored or frozen. Whipped & baked just for you in small, temperature-controlled batches with real dairy butter and Dutch-processed cocoa.",
    photo: "The Best Brownies Ever.jpeg",
    alt: "Freshly baked crackle-top chocolate brownies",
  },
  {
    kicker: "100% Vegetarian Friendly",
    title: "Eggless Without Compromise",
    text: "Eggless artisanal brownies & treats baked on request using our tested recipes that deliver identical crinkle tops and molten fudgy richness.",
    photo: "Soft and Gooey Nutella Brownies - Strawberry in the Desert.jpeg",
    alt: "Gooey Nutella swirl brownies",
  },
  {
    kicker: "Zero Shortcuts",
    title: "Gourmet Ingredients Only",
    text: "Real Belgian chocolate, molten hazelnut Nutella, toasted almonds and cashews, and pure dairy butter in every single tray.",
    photo: "Ultimate Triple Layer Brownies Recipe.jpeg",
    alt: "Triple layer chocolate brownies",
  },
  {
    kicker: "Celebration Ready",
    title: "Luxury Gift Packaging",
    text: "Tailored sampler boxes, elegant ribboned presentation, and complimentary handwritten note cards for birthdays and milestones.",
    photo: "12 Amazing Brownies That Will Make You Drool.jpeg",
    alt: "12 piece artisanal brownie gifting box",
  },
];

export default function TrustBar() {
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (reduced) return undefined;
    const id = setInterval(() => setSlide((s) => (s + 1) % SLIDES.length), 5000);
    return () => clearInterval(id);
  }, [paused]);

  const active = SLIDES[slide];

  return (
    <section
      className="page-band band-space"
      aria-label="Why Shafa's"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="container">
        <div className="dark-band-card">
          <WheatDoodle className="dark-band-bg-wheat" stroke="#F4EDE7" size={180} />

          <div className="dark-band-dots" role="tablist" aria-label="Bakery highlights">
            {SLIDES.map((s, i) => (
              <button
                key={s.title}
                type="button"
                role="tab"
                aria-selected={slide === i}
                aria-label={`Show ${s.title}`}
                className={`dark-dot ${slide === i ? "active" : ""}`}
                onClick={() => setSlide(i)}
              />
            ))}
          </div>

          <div className="dark-media-wrap">
            <SignalArcsDoodle className="dark-signal-doodle" />
            <div className="squircle dark-tv-frame">
              <img key={active.photo} src={img(active.photo)} alt={active.alt} loading="lazy" />
            </div>
          </div>

          <div className="dark-copy" key={active.title}>
            <span className="dark-slide-kicker">{active.kicker}</span>
            <h2 className="dark-h2">{active.title}</h2>
            <p className="dark-desc">{active.text}</p>
            <a href="#contact" className="btn-blob">
              Order Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
