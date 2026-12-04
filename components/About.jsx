import { RotatingSealBadge, SwirlDoodle } from "@/components/Doodles";

export default function About() {
  return (
    <section id="about" className="about-section band-space">
      <div className="container about-grid">
        <div className="about-visual">
          <div className="squircle squircle--sky about-squircle">
            <RotatingSealBadge />
            <SwirlDoodle className="about-doodle-br" size={54} />
            <img
              className="cutout-img about-cutout"
              src="/assest/cutouts/classic-brownies.png"
              alt="Freshly baked fudgy brownies from Shafa's Dessert House"
              loading="lazy"
            />
          </div>
        </div>

        <div className="about-content">
          <h2 className="section-h2">
            Crafting Sweet Moments from Our Kitchen to Yours
          </h2>

          <div className="featured-block">
            <span className="featured-label">Featured Item -</span>
            <div className="featured-row">
              <div className="featured-thumb-plate">
                <img
                  src="/assest/cutouts/nutella-brownies.png"
                  alt="Classic Fudgy Brownies"
                  loading="lazy"
                />
              </div>
              <div className="featured-meta">
                <h3>Classic Fudgy Brownies</h3>
                <span>Half Box (6 pcs) &middot; Pure Butter &amp; Cocoa</span>
              </div>
              <span className="featured-divider" aria-hidden="true"></span>
              <div className="featured-price">₹499</div>
            </div>
          </div>

          <p className="about-short-desc">
            Born from an obsession with authentic desserts, <strong>Shafa&apos;s Dessert House</strong> bakes every
            brownie slab and dream cake fresh to order in small batches&mdash;using pure dairy butter, rich Belgian
            cocoa, and zero premixes.
          </p>
        </div>
      </div>
    </section>
  );
}
