import { MessageCircle } from 'lucide-react';
import FooterReviewsCarousel from './FooterReviewsCarousel';

interface FooterProps {
  onOpenReviews: () => void;
  onGoHome: () => void;
}

export default function Footer({ onOpenReviews, onGoHome }: FooterProps) {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, isReviews?: boolean) => {
    e.preventDefault();
    if (isReviews) {
      onOpenReviews();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    onGoHome();
    setTimeout(() => {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <footer className="bg-[#03050B] text-slate-300">
      {/* Independent Footer Reviews Carousel */}
      <FooterReviewsCarousel />

      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-12 pb-20 md:pb-14">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-slate-800/80">
          <div className="space-y-1.5">
            <a
              href="#home"
              onClick={(e) => handleLinkClick(e, '#home')}
              className="font-display text-lg font-bold tracking-tight text-white inline-block"
            >
              NEXORA <span className="text-blue-400 font-semibold">Web Solutions</span>
            </a>
            <p className="text-sm text-slate-400">
              Building Digital Experiences That Matter.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <a
              href="#home"
              onClick={(e) => handleLinkClick(e, '#home')}
              className="text-slate-300 hover:text-white transition-colors"
            >
              Home
            </a>
            <span className="text-slate-750" aria-hidden="true">|</span>
            <a
              href="#categories"
              onClick={(e) => handleLinkClick(e, '#categories')}
              className="text-slate-300 hover:text-white transition-colors"
            >
              Websites We Design
            </a>
            <span className="text-slate-750" aria-hidden="true">|</span>
            <a
              href="#portfolio"
              onClick={(e) => handleLinkClick(e, '#portfolio')}
              className="text-slate-300 hover:text-white transition-colors"
            >
              Our Work
            </a>
            <span className="text-slate-750" aria-hidden="true">|</span>
            <a
              href="#reviews"
              onClick={(e) => handleLinkClick(e, '#reviews', true)}
              className="text-blue-400 hover:text-blue-300 font-medium transition-colors"
            >
              Reviews &amp; Testimonials
            </a>
            <span className="text-slate-750" aria-hidden="true">|</span>
            <a
              href="#why-us"
              onClick={(e) => handleLinkClick(e, '#why-us')}
              className="text-slate-300 hover:text-white transition-colors"
            >
              Why Us
            </a>
            <span className="text-slate-750" aria-hidden="true">|</span>
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className="text-slate-300 hover:text-white transition-colors"
            >
              Contact
            </a>
          </nav>

          <a
            href="https://wa.me/923408417716"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-emerald-400 hover:text-emerald-300 transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp: </span>
            <span className="font-mono tabular-nums">03408417716</span>
          </a>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} Nexora Web Solutions. All rights reserved.</p>
          <p>Modern Website Design &amp; Development Agency</p>
        </div>
      </div>
    </footer>
  );
}
