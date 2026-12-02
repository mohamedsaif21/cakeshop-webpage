"use client";
import { NAV_LINKS } from "@/lib/data";
import { EMAIL } from "@/lib/whatsapp";
import { SocialIcon } from "@/components/Doodles";
import { useUI } from "./UIProvider";

const FOOTER_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#menu", label: "Signature Menu" },
  { href: "#box-builder", label: "Custom Box" },
  { href: "#about", label: "Our Story" },
  { href: "#how-to-order", label: "How to Order" },
  { href: "#reviews", label: "Reviews" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" },
];

const HIGHLIGHTS = [
  "Classic Fudgy Brownies", "Nutella Swirl Brownies", "Bombshell Oreo Brownies",
  "Blonde Brownies (Haole)", "Tin Can Dream Cake", "12-Brownie Sampler Box",
];

export default function Footer() {
  const { showToast } = useUI();

  return (
    <div className="site-footer-wrap">
      <footer className="site-footer">
        <div className="container">
          <div className="footer-top-strip">
            <p className="footer-top-note">Pre-Order Artisanal Bakery &middot; Quality Guaranteed</p>

            <a href="#home" className="footer-logo-wordmark" aria-label="Shafa's Dessert House">
              SHAFA&apos;S<span className="brand-dot" aria-hidden="true"></span>
            </a>

            <div className="footer-follow">
              <span>Follow us on-</span>
              <a
                href="https://wa.me/919043569743"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-icon-btn"
                aria-label="WhatsApp"
              >
                <SocialIcon kind="whatsapp" size={18} />
              </a>
              <a
                href="#contact"
                className="footer-icon-btn"
                aria-label="Instagram"
                onClick={(e) => {
                  e.preventDefault();
                  showToast("Instagram: @shafasdesserthouse");
                }}
              >
                <SocialIcon kind="instagram" size={18} />
              </a>
              <a href="tel:+919043569743" className="footer-icon-btn" aria-label="Call Shafa's">
                <SocialIcon kind="phone" size={18} />
              </a>
            </div>
          </div>

          <div className="footer-mosaic">
            <div className="footer-brand-box">
              <h4>Shafa&apos;s Dessert House</h4>
              <div className="footer-socials">
                <a href="https://wa.me/919043569743" target="_blank" rel="noopener noreferrer" className="tag-pill">
                  <SocialIcon kind="whatsapp" size={16} />
                  <span>WhatsApp</span>
                </a>
                <a href="tel:+919043569743" className="tag-pill">
                  <SocialIcon kind="phone" size={16} />
                  <span>Call Us</span>
                </a>
              </div>
            </div>

            <div className="footer-column">
              <h5>Quick Links</h5>
              <ul className="footer-nav">
                {FOOTER_LINKS.map((l) => (
                  <li key={l.href}>
                    <a href={l.href}>{l.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-column">
              <h5>Menu Highlights</h5>
              <ul className="footer-nav">
                {HIGHLIGHTS.map((h) => (
                  <li key={h}>
                    <a href="#menu">{h}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-column">
              <h5>Pre-Order Policy</h5>
              <div className="footer-notice">
                <h6>Small Batch Baking</h6>
                <p>
                  Every item is baked fresh strictly to order. Please book at least <strong>24 to 48 hours</strong> in
                  advance to secure your baking slot.
                </p>
              </div>
              <p className="footer-contact">
                {EMAIL}
                <br />
                +91 90435 69743
              </p>
            </div>
          </div>

          <div className="footer-credits">
            <p>&copy; 2026 Shafa&apos;s Dessert House. All Rights Reserved. Handcrafted with care and pure cocoa.</p>
            <p>Baked Fresh to Order &middot; 100% Eggless Options</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
