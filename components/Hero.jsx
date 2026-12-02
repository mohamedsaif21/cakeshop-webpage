import { ChevronIcon } from "@/components/Doodles";

export default function Hero() {
  return (
    <section id="home" className="page-band hero-section">
      <div className="container">
        <div className="hero-card">
          <div className="hero-body-grid">
            <div className="hero-left">
              <div className="hero-badges">
                <span className="sticker sticker--green-dark sticker--sm hero-badge-fudgy">
                  Fudgy
                </span>
                <span className="sticker sticker--orange sticker--sm hero-badge-eggless">
                  Eggless
                </span>
              </div>

              <h1 className="hero-h1">
                <span className="hero-word">Brownies</span>{" "}
                <span className="hero-word">Made</span>{" "}
                <span className="hero-word">to</span>{" "}
                <span className="hero-word">Make</span>{" "}
                <span className="hero-word">You</span>{" "}
                <span className="hero-word">Melt.</span>
              </h1>

              <p className="hero-sub">
                Brownies, Blondies &amp; Dream Cakes.
              </p>

              <p className="hero-desc">
                Baked fresh strictly to order at <strong>Shafa&apos;s Dessert House</strong> with pure dairy butter and
                rich Belgian chocolate&mdash;dense, deeply fudgy desserts crafted for every sweet craving.
              </p>

              <div className="hero-actions">
                <a href="#menu" className="btn-blob">
                  Explore Menu
                </a>
                <a href="#contact" className="btn-text-link">
                  <span>Order Now</span>
                  <ChevronIcon size={16} />
                </a>
              </div>
            </div>

            <div className="hero-right">
              <div className="squircle squircle--yellow hero-panel">
                <img
                  className="cutout-img hero-cutout"
                  src="/assest/cutouts/hero-brownie.png"
                  alt="Shafa's signature layered chocolate brownie"
                  fetchPriority="high"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
