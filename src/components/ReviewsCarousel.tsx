import { Star, MessageSquare } from 'lucide-react';
import { REVIEWS_DATA } from '../data/reviewsData';

export default function ReviewsCarousel() {
  // Use first 12 reviews for homepage carousel
  const carouselReviews = REVIEWS_DATA.slice(0, 12);
  // Duplicate array for seamless infinite loop
  const duplicatedReviews = [...carouselReviews, ...carouselReviews];

  return (
    <section
      id="reviews-carousel"
      className="py-16 sm:py-24 bg-gradient-to-b from-[#050811] via-[#070D1C] to-[#050811] border-b border-slate-800/80 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 mb-10 text-center sm:text-left flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-semibold text-blue-400 mb-3">
            <MessageSquare className="w-3.5 h-3.5" />
            Client Success Stories
          </div>
          <h2
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
            style={{ textWrap: 'balance' }}
          >
            What Our Clients Say
          </h2>
        </div>
        <p className="text-sm sm:text-base text-slate-400 max-w-md">
          Trusted by businesses, agencies, and entrepreneurs across industries for high-performance web solutions.
        </p>
      </div>

      {/* Infinite Horizontal Marquee Carousel with Pause on Hover */}
      <div className="relative w-full overflow-hidden group">
        {/* Left & Right gradient fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 sm:w-36 bg-gradient-to-r from-[#050811] to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 sm:w-36 bg-gradient-to-l from-[#050811] to-transparent z-10"
        />

        <div className="animate-marquee flex gap-6 py-3 group-hover:[animation-play-state:paused] cursor-grab">
          {duplicatedReviews.map((rev, idx) => (
            <div
              key={`${rev.id}-${idx}`}
              className="w-[340px] sm:w-[380px] shrink-0 rounded-2xl bg-[#0B1222] border border-slate-800/90 p-6 flex flex-col justify-between shadow-xl shadow-blue-950/20 hover:border-blue-500/50 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-[11px] font-medium text-blue-400 bg-blue-500/10 px-2.5 py-0.5 rounded-full border border-blue-500/20">
                    {rev.serviceCategory}
                  </span>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed mb-6 italic">
                  &ldquo;{rev.reviewText}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-display font-semibold text-white text-sm">
                    {rev.reviewerName}
                  </h3>
                  <p className="text-xs text-slate-400">{rev.businessName}</p>
                </div>
                <span className="text-[10px] text-slate-500 bg-slate-900 px-2 py-1 rounded border border-slate-800">
                  Demo Testimonial
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
