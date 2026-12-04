import { REVIEWS } from "@/lib/data";
import { StarIcon } from "@/components/Doodles";

const REVIEW_THEMES = ["review-box--sky", "review-box--peach", "review-box--yellow"];

export default function Reviews() {
  return (
    <section id="reviews" className="reviews-section band-space">
      <div className="container">
        <div className="reviews-header">
          <h2 className="section-h2">Loved by Dessert Connoisseurs</h2>
          <span className="sticker sticker--green-dark sticker--sm" aria-hidden="true">
            500+ Happy Orders
          </span>
        </div>

        <div className="reviews-grid">
          {REVIEWS.map((r, idx) => (
            <figure className={`review-box ${REVIEW_THEMES[idx % REVIEW_THEMES.length]}`} key={r.name}>
              <div className="review-top">
                <div className="quote-glyph" aria-hidden="true">&ldquo;</div>
                <div className="review-stars">
                  <span className="sr-only">Rated 5 out of 5</span>
                  {[...Array(5)].map((_, i) => (
                    <StarIcon
                      key={i}
                      size={18}
                      fill={idx === 2 ? "#F66232" : "#F1EA2A"}
                      stroke="#311311"
                    />
                  ))}
                </div>
              </div>
              <blockquote className="review-quote">{r.quote}</blockquote>
              <figcaption className="reviewer-meta">
                <span className="reviewer-initials" aria-hidden="true">{r.initials}</span>
                <span>
                  <span className="reviewer-name">{r.name}</span>
                  <span className="reviewer-sub">{r.sub}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
