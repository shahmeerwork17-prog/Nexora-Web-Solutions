import { ArrowUpRight, Eye, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import {
  PORTFOLIO_PROJECTS,
  PortfolioProject,
  WEBSITE_CATEGORIES,
  WebsiteCategoryId,
} from '../data/portfolioData';
import ProjectMockupCanvas from './ProjectMockupCanvas';

interface PortfolioSectionProps {
  activeCategory: WebsiteCategoryId;
  onChangeCategory: (categoryId: WebsiteCategoryId) => void;
  onSelectProject: (project: PortfolioProject) => void;
}

export default function PortfolioSection({
  activeCategory,
  onChangeCategory,
  onSelectProject,
}: PortfolioSectionProps) {
  const filteredProjects =
    activeCategory === 'all'
      ? PORTFOLIO_PROJECTS.filter((project) => project.featuredInAll)
      : PORTFOLIO_PROJECTS.filter((project) => project.categoryId === activeCategory);

  const activeCategoryMeta = WEBSITE_CATEGORIES.find((c) => c.id === activeCategory);

  return (
    <section
      id="portfolio"
      className="scroll-mt-16 bg-[#050811] text-white border-b border-slate-800/80"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-sm font-semibold text-blue-400 mb-2">Our Portfolio</p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              Our Recent Work
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-400 max-w-md">
            Interactive concept designs and demo websites crafted across industries.
          </p>
        </div>

        {/* Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter recent work by category"
          className="flex items-center gap-1.5 overflow-x-auto pb-3 mb-8 border-b border-slate-800/80"
        >
          <button
            role="tab"
            type="button"
            aria-selected={activeCategory === 'all'}
            onClick={() => onChangeCategory('all')}
            className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
              activeCategory === 'all'
                ? 'bg-blue-600 text-white'
                : 'text-slate-400 hover:text-white hover:bg-slate-900'
            }`}
          >
            All Designs
          </button>

          {WEBSITE_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => onChangeCategory(category.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                {category.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Category Context Bar when exploring a specific category */}
        {activeCategory !== 'all' && activeCategoryMeta && (
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 px-4 py-3 rounded-xl bg-[#0B1222] border border-slate-800/90">
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <span className="font-display font-semibold text-white">
                {activeCategoryMeta.title}
              </span>
              <span className="text-slate-600" aria-hidden="true">
                ·
              </span>
              <span className="text-slate-400 tabular-nums">
                {filteredProjects.length} Designs Available
              </span>
            </div>

            <button
              type="button"
              onClick={() => onChangeCategory('all')}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              All Categories
            </button>
          </div>
        )}

        {/* Visual Website Design Showcase Grid */}
        <div
          key={activeCategory}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.7,
                delay: Math.min(index * 0.06, 0.24),
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group rounded-2xl bg-[#0B1222] border border-slate-800/90 hover:border-blue-500/60 hover:shadow-xl hover:shadow-blue-950/30 overflow-hidden transition-all duration-200 hover:-translate-y-1 flex flex-col"
            >
              {/* Website Preview Frame with Subtle Interactive Hover Overlay */}
              <div className="p-4 sm:p-5 bg-[#070B14] border-b border-slate-800/80">
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`View ${project.title} website preview`}
                  className="relative w-full text-left cursor-pointer rounded-xl overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <div className="transition-transform duration-300 ease-out group-hover:scale-[1.015]">
                    <ProjectMockupCanvas project={project} viewport="desktop" compact />
                  </div>

                  {/* Subtle Hover Showcase Overlay */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[#050811]/0 group-hover:bg-[#050811]/35 transition-colors duration-200 flex items-center justify-center"
                  >
                    <span className="opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0B1222]/95 border border-blue-500/50 text-xs font-semibold text-white shadow-lg backdrop-blur-sm">
                      <Eye className="w-3.5 h-3.5 text-blue-400" />
                      Preview Design
                    </span>
                  </div>
                </button>
              </div>

              {/* Concise Footer: Project Name, Category & Action Buttons */}
              <div className="p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-1">
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span
                      className={`font-semibold px-2 py-0.5 rounded-full ${
                        project.statusLabel === 'Developed by Nexora'
                          ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                          : 'text-blue-400'
                      }`}
                    >
                      {project.statusLabel}
                    </span>
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-white truncate">
                    {project.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-300 hover:text-white bg-slate-900 hover:bg-slate-800 border border-slate-700/80 rounded-lg transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5 text-blue-400" />
                    Preview
                  </button>
                  <a
                    href={project.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit official ${project.title} reference website`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors duration-150 shadow-sm"
                  >
                    Visit Website
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
