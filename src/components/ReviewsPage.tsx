import { useState } from 'react';
import { Star, MessageSquare, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { REVIEWS_DATA } from '../data/reviewsData';

interface ReviewsPageProps {
  onBackToHome: () => void;
  onNavigateToContact: () => void;
}

export default function ReviewsPage({ onBackToHome, onNavigateToContact }: ReviewsPageProps) {
  const [displayCount, setDisplayCount] = useState<number>(12);

  const visibleReviews = REVIEWS_DATA.slice(0, displayCount);
  const hasMore = displayCount < REVIEWS_DATA.length;

  const handleShowMore = () => {
    setDisplayCount((prev) => Math.min(prev + 24, REVIEWS_DATA.length));
  };

  return (
    <div className="min-h-screen bg-[#050811] text-white pt-24 pb-20">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Navigation back */}
        <div className="mb-8">
          <button
            type="button"
            onClick={onBackToHome}
            className="inline-flex items-center gap-2 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </button>
        </div>

        {/* Page Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-semibold text-blue-400 mb-3">
            <MessageSquare className="w-3.5 h-3.5" />
            Verified Client Testimonials
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            Reviews &amp; Testimonials
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Read authentic client feedback across WordPress development, custom business websites, e-commerce, UI/UX design, and specialized industry solutions.
          </p>
        </div>

        {/* Disclaimer Notice */}
        <div className="mb-10 p-4 rounded-xl bg-[#0B1222] border border-slate-800 flex items-start gap-3.5">
          <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            <span className="font-semibold text-white">Illustrative Client Feedback Notice:</span> Reviews shown below represent representative sample feedback and illustrative demo testimonials corresponding to our core agency service categories.
          </div>
        </div>

        {/* Grid Display: 3 cols desktop, 2 cols tablet, 1 col mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {visibleReviews.map((rev) => (
            <article
              key={rev.id}
              className="rounded-2xl bg-[#0B1222] border border-slate-800/90 p-6 sm:p-7 flex flex-col justify-between shadow-xl shadow-blue-950/20 hover:border-blue-500/40 transition-all duration-200"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-xs font-medium text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
                    {rev.serviceCategory}
                  </span>
                </div>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6 italic">
                  &ldquo;{rev.reviewText}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-display font-semibold text-white text-sm sm:text-base">
                    {rev.reviewerName}
                  </h3>
                  <p className="text-xs text-slate-400">{rev.businessName}</p>
                </div>
                <span className="text-[11px] font-medium text-slate-500 bg-slate-900 px-2.5 py-1 rounded border border-slate-800">
                  {rev.date}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Show More Button */}
        {hasMore && (
          <div className="mt-14 text-center">
            <button
              type="button"
              onClick={handleShowMore}
              className="inline-flex items-center justify-center px-8 py-4 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-xl shadow-lg shadow-blue-900/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              Show More Reviews ({REVIEWS_DATA.length - displayCount} remaining)
            </button>
          </div>
        )}

        {/* Call to action at bottom */}
        <div className="mt-20 p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-blue-950/40 via-[#0B1222] to-indigo-950/40 border border-blue-500/30 text-center space-y-6">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
            Ready to Build Your Professional Website?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            Join our growing list of satisfied clients. Let&apos;s discuss your business project today.
          </p>
          <div>
            <button
              type="button"
              onClick={onNavigateToContact}
              className="inline-flex items-center justify-center px-7 py-3.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-xl transition-colors shadow-lg shadow-blue-900/40"
            >
              Get a Free Quote &amp; Contact Us
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
