import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoriesSection from './components/CategoriesSection';
import PortfolioSection from './components/PortfolioSection';
import ReviewsCarousel from './components/ReviewsCarousel';
import WhyChooseSection from './components/WhyChooseSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ProjectPreviewModal from './components/ProjectPreviewModal';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import ReviewsPage from './components/ReviewsPage';
import {
  PORTFOLIO_PROJECTS,
  PortfolioProject,
  WebsiteCategoryId,
} from './data/portfolioData';

export default function App() {
  const [currentView, setCurrentView] = useState<'home' | 'reviews'>('home');
  const [activeCategory, setActiveCategory] = useState<WebsiteCategoryId>('all');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [inquirySubject, setInquirySubject] = useState<string>('');

  const projectsInView =
    activeCategory === 'all'
      ? PORTFOLIO_PROJECTS.filter((project) => project.featuredInAll)
      : PORTFOLIO_PROJECTS.filter((project) => project.categoryId === activeCategory);

  const handleSelectCategory = (categoryId: WebsiteCategoryId) => {
    setCurrentView('home');
    setActiveCategory(categoryId);
    setTimeout(() => {
      const portfolioEl = document.getElementById('portfolio');
      if (portfolioEl) {
        portfolioEl.scrollIntoView({ behavior: 'smooth' });
      }
    }, 50);
  };

  const handleInquireSimilar = (projectTitle: string, category: string) => {
    setCurrentView('home');
    setSelectedProject(null);
    setInquirySubject(`${projectTitle} (${category})`);
    setTimeout(() => {
      const contactEl = document.getElementById('contact');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth' });
      }
    }, 50);
  };

  const handleNavigateToContact = () => {
    setCurrentView('home');
    setTimeout(() => {
      const contactEl = document.getElementById('contact');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth' });
      }
    }, 50);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#050811] text-slate-100">
        <Navbar
          currentView={currentView}
          onGoHome={() => {
            setCurrentView('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenReviews={() => {
            setCurrentView('reviews');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />

        <main className="flex-1">
          {currentView === 'home' ? (
            <>
              <div id="home">
                <Hero />
              </div>
              <CategoriesSection onSelectCategory={handleSelectCategory} />
              <PortfolioSection
                activeCategory={activeCategory}
                onChangeCategory={setActiveCategory}
                onSelectProject={setSelectedProject}
              />
              <ReviewsCarousel />
              <WhyChooseSection />
              <ContactSection prefillSubject={inquirySubject} />
            </>
          ) : (
            <ReviewsPage
              onBackToHome={() => {
                setCurrentView('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onNavigateToContact={handleNavigateToContact}
            />
          )}
        </main>

        <Footer
          onGoHome={() => {
            setCurrentView('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenReviews={() => {
            setCurrentView('reviews');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />

        <FloatingWhatsApp />

        <ProjectPreviewModal
          project={selectedProject}
          projectsInView={projectsInView}
          onSelectProject={setSelectedProject}
          onClose={() => setSelectedProject(null)}
          onInquireSimilar={handleInquireSimilar}
        />
      </div>
    </MotionConfig>
  );
}
