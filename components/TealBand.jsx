import { img } from "@/lib/data";
import { CartoonAvatar, PaleYellowRing, StarIcon } from "@/components/Doodles";

const PILLS = [
  "Eggless",
  "Nutella",
  "Oreo",
  "Blondies",
  "Dream Cake",
  "Gift Boxes",
];

export default function TealBand() {
  return (
    <section className="page-band band-space" aria-label="Bakery highlights">
      <div className="container">
        <div className="teal-band-card">
          <img
            className="teal-corner-cookie"
            src={img("Bombshell Oreo Brownies.jpeg")}
            alt=""
            aria-hidden="true"
            loading="lazy"
          />

          <div className="teal-left">
            <PaleYellowRing className="teal-ring-doodle" />
            <h2 className="teal-h2">
              Zero Preservatives.
              <br />
              Pure Butter.
              <br />
              100% Freshly Baked.
            </h2>

            <div className="teal-avatar-row">
              <CartoonAvatar />
              <div>
                <p className="teal-caption">Small-batch brownies &amp; cakes baked strictly to pre-order.</p>
                <a href="#menu" className="teal-link">
                  What we are baking?
                </a>
              </div>
            </div>
          </div>

          <div className="teal-divider" aria-hidden="true"></div>

          <div className="teal-right">
            <div className="teal-stat">
              <span>4.9</span>
              <StarIcon size={32} fill="#FFFFFF" stroke="#0A5862" />
              <span className="teal-stat-sub">500+ Dessert Lovers</span>
            </div>

            <div className="teal-pills-grid">
              {PILLS.map((label) => (
                <a href="#menu" className="teal-pill" key={label}>
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
