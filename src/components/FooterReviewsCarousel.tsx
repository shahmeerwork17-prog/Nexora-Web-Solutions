import { Star } from 'lucide-react';
import { REVIEWS_DATA } from '../data/reviewsData';

export default function FooterReviewsCarousel() {
  // Use a different slice (e.g. reviews 12 to 24) for footer variety
  const footerReviews = REVIEWS_DATA.slice(12, 24);
  const duplicatedFooterReviews = [...footerReviews, ...footerReviews];

  return (
    <div className="w-full overflow-hidden group py-4 border-t border-b border-slate-800/80 bg-[#04060E]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 mb-3 flex items-center justify-between gap-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Client Feedback &amp; Reviews Showcase
        </p>
        <span className="text-[11px] text-slate-500">Auto-scrolling showcase (Hover to pause)</span>
      </div>

      <div className="relative w-full overflow-hidden">
        {/* Left & Right gradient fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 bottom-0 w-20 sm:w-28 bg-gradient-to-r from-[#04060E] to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 bottom-0 w-20 sm:w-28 bg-gradient-to-l from-[#04060E] to-transparent z-10"
        />

        <div className="animate-marquee-slow flex gap-5 py-2 group-hover:[animation-play-state:paused] cursor-grab">
          {duplicatedFooterReviews.map((rev, idx) => (
            <div
              key={`footer-rev-${rev.id}-${idx}`}
              className="w-[300px] sm:w-[340px] shrink-0 rounded-xl bg-[#080E1C] border border-slate-800/90 p-4 flex flex-col justify-between shadow-md hover:border-slate-700 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10px] font-medium text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 truncate max-w-[150px]">
                    {rev.serviceCategory}
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed mb-3 line-clamp-2 italic">
                  &ldquo;{rev.reviewText}&rdquo;
                </p>
              </div>
              <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-800/60 text-xs">
                <span className="font-semibold text-white truncate">{rev.reviewerName}</span>
                <span className="text-slate-400 truncate text-[11px]">{rev.businessName}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
