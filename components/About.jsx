import { ABOUT_FEATURES, img } from "@/lib/data";
import { RotatingSealBadge, SignalArcsDoodle, SwirlDoodle } from "@/components/Doodles";

export default function About() {
  return (
    <section id="about" className="about-section band-space">
      <div className="container about-grid">
        <div className="about-visual">
          <div className="squircle squircle--sky about-squircle">
            <RotatingSealBadge />
            <SwirlDoodle className="about-doodle-br" size={58} />
            <img
              className="cutout-img about-cutout"
              src="/assest/cutouts/classic-brownies.png"
              alt="Freshly baked fudgy brownies from Shafa's Dessert House"
              loading="lazy"
            />
          </div>
        </div>

        <div className="about-content">
          <div className="about-heading-wrap">
            <SignalArcsDoodle className="about-splash-doodle" />
            <h2 className="section-h2">
              Crafting Sweet Moments from Our Kitchen to Yours
              <img
                className="about-inline-thumb"
                src={img("The Best Brownies Ever.jpeg")}
                alt=""
                aria-hidden="true"
                loading="lazy"
              />
            </h2>
          </div>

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

          <div className="about-paragraphs">
            <p className="body-copy">
              <strong>Shafa&apos;s Dessert House</strong> was born from an unapologetic obsession with authentic,
              melt-in-the-mouth desserts. While commercial bakeries rely on premixes, artificial stabilizers, and mass
              production, we believe true dessert alchemy happens in small, lovingly crafted batches.
            </p>
            <p className="body-copy">
              Every brownie slab, crinkle top, and celebratory cake is baked fresh upon order in our dedicated home
              kitchen. We measure quality by the rich aroma of pure molten chocolate, the crackle of a warm crust, and the
              joyful smiles shared around the table.
            </p>
          </div>

          <div className="about-pillars">
            {ABOUT_FEATURES.map((f) => (
              <div className="about-pillar" key={f.title}>
                <h4>{f.title}</h4>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
