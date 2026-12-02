import {
  ChevronIcon,
  CookieDoodle,
  CrumbSticker,
  SprinklesDoodle,
  StarIcon,
  SteamSquiggle,
} from "@/components/Doodles";

export default function Hero() {
  return (
    <section id="home" className="page-band hero-section">
      <div className="container">
        <div className="hero-card">
          <div className="hero-headline-wrap">
            <SteamSquiggle className="hero-steam-pos" />
            <span className="sticker sticker--green-dark hero-sticker-fudgy" aria-hidden="true">
              FUDGY
            </span>
            <span className="sticker sticker--orange hero-sticker-eggless" aria-hidden="true">
              EGGLESS
            </span>
            <h1 className="hero-h1">
              <span className="hero-word">Handcrafted</span>{" "}
              <span className="hero-word">Indulgence,</span>{" "}
              <span className="hero-word">Baked</span>{" "}
              <span className="hero-word">With</span>{" "}
              <span className="hero-word">Passion.</span>
            </h1>
          </div>

          <div className="hero-body-grid">
            <div className="hero-left">
              <p className="hero-sub">
                Premium brownies, blondies &amp; dream cakes made fresh
                <span className="sticker sticker--sky sticker--sm hero-sub-inline-sticker" aria-hidden="true">
                  FRESH
                </span>
              </p>

              <p className="hero-desc">
                Welcome to <strong>Shafa&apos;s Dessert House</strong>. We bake ultra-fudgy brownies, golden blondies,
                and layered dream cakes using real butter, rich Belgian cocoa, and heartfelt home recipes. Zero
                preservatives, made fresh for your sweetest moments.
              </p>

              <div className="hero-actions">
                <div className="hero-cta-wrap">
                  <a href="#menu" className="btn-blob">
                    Explore Menu
                  </a>
                  <CrumbSticker />
                </div>
                <a href="#contact" className="btn-text-link">
                  <span>Order Now</span>
                  <ChevronIcon size={16} />
                </a>
              </div>

              <div className="hero-rating-row">
                <div className="hero-rating-pill">
                  <StarIcon size={16} />
                  <span>
                    <strong>4.9 / 5</strong> &middot; Loved by 500+ Dessert Enthusiasts
                  </span>
                </div>
                <div className="hero-rating-pill">
                  <span>100% Freshly Baked &middot; Eggless Options</span>
                </div>
              </div>
            </div>

            <div className="hero-right">
              <div className="squircle squircle--yellow hero-panel">
                <span className="hero-panel-caption">Signature bakes &middot; made to order</span>
                <CookieDoodle className="hero-panel-doodle" size={62} />
                <SprinklesDoodle className="hero-panel-doodle-bl" />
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
