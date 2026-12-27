import { Star } from "lucide-react";
import { GOOGLE_RATING, GOOGLE_REVIEW_COUNT, GOOGLE_REVIEW_EXTRACTS, GOOGLE_REVIEWS_CHECKED, GOOGLE_REVIEWS_URL } from "@/lib/googleReviews";

export default function GoogleReviews({ heading = "What clients say on Google" }: { heading?: string }) {
  return (
    <section id="reviews" className="section-pad" style={{ background: "var(--black)" }}>
      <div className="container-xl grid gap-10 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <h2 className="h-section">{heading}</h2>
          <p className="mt-6 flex items-center gap-3 text-cream">
            <span className="flex gap-1" aria-hidden="true">
              {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={18} fill="#d4a017" color="#d4a017" />)}
            </span>
            <span className="font-semibold">{GOOGLE_RATING} from {GOOGLE_REVIEW_COUNT} reviews</span>
          </p>
          <p className="mt-2 text-sm text-silver">Checked {GOOGLE_REVIEWS_CHECKED}.</p>
          <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noreferrer" className="btn-outline mt-6"><span>Read them on Google</span></a>
        </div>
        <ul role="list">
          {GOOGLE_REVIEW_EXTRACTS.map((quote) => (
            <li key={quote} className="border-t py-6 first:border-t-0 first:pt-0" style={{ borderColor: "var(--border)" }}>
              <blockquote className="font-serif text-xl leading-relaxed text-cream md:text-2xl">&ldquo;{quote}&rdquo;</blockquote>
              <p className="mt-2 text-sm text-silver">Google review</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
