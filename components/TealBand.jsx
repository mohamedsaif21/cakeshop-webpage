"use client";
import { useState } from "react";
import { img } from "@/lib/data";

const SPECIALTIES = [
  { label: "EGGLESS", href: "#menu", note: "100% Vegetarian" },
  { label: "NUTELLA", href: "#menu", note: "Molten Swirl" },
  { label: "OREO", href: "#menu", note: "Bombshell Crunch" },
  { label: "BLONDIES", href: "#menu", note: "Browned Butter" },
  { label: "DREAM CAKE", href: "#menu", note: "5-Layer Tin" },
  { label: "GIFT BOXES", href: "#box-builder", note: "Custom & Sampler" },
];

export default function TealBand() {
  const [selected, setSelected] = useState(0);

  return (
    <section className="page-band band-space" aria-label="Bakery highlights">
      <div className="container">
        <div className="dash-band-card">
          <div className="dash-top-bar">
            <div className="dash-avatar-sq">
              <img src={img("Bombshell Oreo Brownies.jpeg")} alt="Freshly baked brownies" loading="lazy" />
            </div>

            <div className="dash-monogram" aria-hidden="true">
              SHAFA&apos;S<span className="brand-dot" aria-hidden="true"></span>
            </div>

            <div className="dash-top-rating">
              <strong>4.9 ★</strong>
              <span>500+ LOVERS</span>
            </div>
          </div>

          <div className="dash-main-grid">
            <div className="dash-hero-copy">
              <p className="dash-kicker">THIS IS SHAFA&apos;S DESSERT HOUSE</p>
              <h2 className="dash-headline">
                <span className="dash-highlight-wrap">
                  <span className="dash-highlight-block">ZERO PRESERVATIVES</span>
                  <span className="dash-asterisk" aria-hidden="true">*</span>
                </span>
                <br />
                PURE BUTTER.
                <br />
                100% FRESHLY BAKED.
              </h2>
              <div className="dash-cta-row">
                <a href="#menu" className="btn-blob btn-blob--sm">
                  What We Are Baking
                </a>
                <span className="dash-sub-note">Small-batch brownies &amp; cakes baked strictly to pre-order.</span>
              </div>
            </div>

            <aside className="dash-menu-box" aria-label="House specialties">
              <div className="dash-menu-head">
                <span>SPECIALTIES</span>
                <span aria-hidden="true">&minus;</span>
              </div>
              <ul className="dash-menu-list">
                {SPECIALTIES.map((item, idx) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className={`dash-menu-item ${selected === idx ? "is-active" : ""}`}
                      onMouseEnter={() => setSelected(idx)}
                      onFocus={() => setSelected(idx)}
                    >
                      <span>{item.label}</span>
                      <span className="dash-menu-dot" aria-hidden="true"></span>
                    </a>
                  </li>
                ))}
              </ul>
              <div className="dash-menu-foot">
                <div className="dash-menu-mode is-active">
                  <span className="dash-radio-sq" aria-hidden="true"></span>
                  <span>MADE TO ORDER</span>
                </div>
                <div className="dash-menu-mode">
                  <span className="dash-radio-sq dash-radio-sq--empty" aria-hidden="true"></span>
                  <span>24–48 HRS NOTICE</span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
