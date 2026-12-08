import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import nexoraLogo from '../assets/images/nexora_logo.jpg';

interface NavbarProps {
  currentView: 'home' | 'reviews';
  onGoHome: () => void;
  onOpenReviews: () => void;
}

export default function Navbar({ currentView, onGoHome, onOpenReviews }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (e: React.MouseEvent<HTMLElement>, href: string, isReviews?: boolean) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    if (isReviews) {
      onOpenReviews();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (currentView !== 'home') {
      onGoHome();
      setTimeout(() => {
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#050811]/90 backdrop-blur-md border-b border-slate-800/80">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Lockup */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
        >
          <img
            src={nexoraLogo}
            alt="Nexora Web Solutions logo"
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-md object-contain shrink-0"
          />
          <span>
            NEXORA <span className="text-blue-400 font-semibold">Web Solutions</span>
          </span>
        </a>

        {/* Zone 2: Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="text-sm font-medium text-slate-300 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Home
          </a>
          <a
            href="#categories"
            onClick={(e) => handleNavClick(e, '#categories')}
            className="text-sm font-medium text-slate-300 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Websites We Design
          </a>
          <a
            href="#portfolio"
            onClick={(e) => handleNavClick(e, '#portfolio')}
            className="text-sm font-medium text-slate-300 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Our Work
          </a>
          <a
            href="#reviews-carousel"
            onClick={(e) => handleNavClick(e, '#reviews-carousel')}
            className="text-sm font-medium text-slate-300 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Testimonials
          </a>
          <button
            type="button"
            onClick={(e) => handleNavClick(e, '#reviews', true)}
            className={`text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
              currentView === 'reviews' ? 'text-blue-400 font-semibold' : 'text-slate-300 hover:text-white'
            }`}
          >
            Reviews Page
          </button>
          <a
            href="#why-us"
            onClick={(e) => handleNavClick(e, '#why-us')}
            className="text-sm font-medium text-slate-300 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Why Us
          </a>
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="text-sm font-medium text-slate-300 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Contact Us
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-slate-200 hover:text-white hover:bg-slate-800/70 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-800/80 bg-[#050811] px-5 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, '#home')}
              className="px-3 py-3 text-base font-medium text-slate-200 hover:text-white hover:bg-slate-900 rounded-lg transition-colors"
            >
              Home
            </a>
            <a
              href="#categories"
              onClick={(e) => handleNavClick(e, '#categories')}
              className="px-3 py-3 text-base font-medium text-slate-200 hover:text-white hover:bg-slate-900 rounded-lg transition-colors"
            >
              Websites We Design
            </a>
            <a
              href="#portfolio"
              onClick={(e) => handleNavClick(e, '#portfolio')}
              className="px-3 py-3 text-base font-medium text-slate-200 hover:text-white hover:bg-slate-900 rounded-lg transition-colors"
            >
              Our Work
            </a>
            <a
              href="#reviews"
              onClick={(e) => handleNavClick(e, '#reviews', true)}
              className="px-3 py-3 text-base font-medium text-blue-400 hover:text-blue-300 hover:bg-slate-900 rounded-lg transition-colors"
            >
              Reviews &amp; Testimonials
            </a>
            <a
              href="#why-us"
              onClick={(e) => handleNavClick(e, '#why-us')}
              className="px-3 py-3 text-base font-medium text-slate-200 hover:text-white hover:bg-slate-900 rounded-lg transition-colors"
            >
              Why Us
            </a>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="px-3 py-3 text-base font-medium text-slate-200 hover:text-white hover:bg-slate-900 rounded-lg transition-colors"
            >
              Contact
            </a>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="mt-2 inline-flex items-center justify-center px-4 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors"
            >
              Contact Us
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
