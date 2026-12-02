"use client";
import { useEffect, useRef, useState } from "react";
import { NAV_LINKS } from "@/lib/data";
import { waLink } from "@/lib/whatsapp";
import { useCart } from "@/components/CartProvider";
import { AnnouncementBadge, BagIcon, ChevronIcon, GiftDoodle } from "@/components/Doodles";

const HELLO = waLink("Hi Shafa's Dessert House! I'd like to place a fresh pre-order.");

const ANNOUNCEMENTS = [
  { kind: "spark", prefix: "", bold: "Baked fresh", rest: " to order" },
  { kind: "clock", prefix: "Pre-order ", bold: "24–48 hours", rest: " ahead" },
  { kind: "leaf", prefix: "", bold: "100%", rest: " eggless options" },
];

export default function Navbar() {
  const [drawer, setDrawer] = useState(false);
  const [active, setActive] = useState(NAV_LINKS[0].href);
  const [announceIdx, setAnnounceIdx] = useState(0);
  const { count, openCart } = useCart();
  const toggleRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    const targets = NAV_LINKS.map((l) => ({ href: l.href, el: document.querySelector(l.href) })).filter((t) => t.el);
    const onScroll = () => {
      let current = targets[0]?.href ?? NAV_LINKS[0].href;
      for (const t of targets) {
        if (t.el.getBoundingClientRect().top <= 160) current = t.href;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (reduced) return undefined;
    const id = setInterval(() => setAnnounceIdx((i) => (i + 1) % ANNOUNCEMENTS.length), 3500);
    return () => clearInterval(id);
  }, []);

  const closeDrawer = () => {
    setDrawer(false);
    toggleRef.current?.focus();
  };

  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
    if (drawer) closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape" && drawer) closeDrawer();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [drawer]);

  return (
    <>
      <div className="announcement-bar" role="region" aria-label="Bakery announcements">
        <div className="announcement-inner">
          {ANNOUNCEMENTS.map((item, idx) => (
            <div
              key={item.bold + item.rest}
              className={`announce-item ${idx === announceIdx ? "is-active-mobile" : ""}`}
            >
              <AnnouncementBadge kind={item.kind} />
              <span>
                {item.prefix}
                <strong>{item.bold}</strong>
                {item.rest}
              </span>
            </div>
          ))}
        </div>
      </div>

      <header className="site-header">
        <nav className="navbar" id="navbar" aria-label="Primary navigation">
          <a href="#home" className="brand-logo" aria-label="Shafa's Dessert House home">
            <span className="brand-wordmark">
              SHAFA&apos;S<span className="brand-dot" aria-hidden="true"></span>
            </span>
            <span className="brand-subtitle">Dessert House</span>
          </a>

          <ul className="nav-menu">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={`nav-link ${active === l.href ? "active" : ""}`}
                  aria-current={active === l.href ? "location" : undefined}
                >
                  {l.hasGiftIcon && <GiftDoodle size={16} />}
                  <span>{l.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            <a href={HELLO} target="_blank" rel="noopener noreferrer" className="btn-blob btn-blob--sm">
              Order on WhatsApp
            </a>
            <button
              type="button"
              className="nav-bag-btn"
              onClick={openCart}
              aria-label={count > 0 ? `Open order bag with ${count} items` : "Open order bag"}
            >
              <BagIcon size={20} />
              {count > 0 ? (
                <span className="nav-bag-count" aria-hidden="true">{count}</span>
              ) : (
                <span className="nav-bag-dot" aria-hidden="true"></span>
              )}
            </button>
            <button
              ref={toggleRef}
              type="button"
              className="mobile-toggle"
              onClick={() => setDrawer(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawer}
              aria-controls="mobile-drawer"
            >
              <span></span><span></span><span></span>
            </button>
          </div>
        </nav>
      </header>

      <div
        id="mobile-drawer"
        className={`mobile-drawer ${drawer ? "active" : ""}`}
        aria-label="Mobile navigation"
        aria-hidden={!drawer}
        inert={!drawer}
      >
        <div>
          <div className="drawer-header">
            <div className="brand-logo">
              <span className="brand-wordmark">
                SHAFA&apos;S<span className="brand-dot" aria-hidden="true"></span>
              </span>
              <span className="brand-subtitle">Dessert House</span>
            </div>
            <button ref={closeRef} type="button" className="drawer-close" onClick={closeDrawer} aria-label="Close navigation menu">
              &times;
            </button>
          </div>
          <ul className="drawer-links">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="drawer-link" onClick={closeDrawer}>
                  <span>{l.drawer}</span>
                  <ChevronIcon size={20} />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <a href={HELLO} target="_blank" rel="noopener noreferrer" className="btn-blob drawer-cta">
            Chat on WhatsApp
          </a>
          <p className="drawer-contact">
            +91 90435 69743 &middot; Pre-Order Only
          </p>
        </div>
      </div>
    </>
  );
}
