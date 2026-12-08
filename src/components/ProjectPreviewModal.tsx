import { useEffect, useState } from 'react';
import {
  Monitor,
  Smartphone,
  X,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PortfolioProject } from '../data/portfolioData';
import ProjectMockupCanvas from './ProjectMockupCanvas';

interface ProjectPreviewModalProps {
  project: PortfolioProject | null;
  projectsInView: PortfolioProject[];
  onSelectProject: (project: PortfolioProject) => void;
  onClose: () => void;
  onInquireSimilar: (projectTitle: string, category: string) => void;
}

export default function ProjectPreviewModal({
  project,
  projectsInView,
  onSelectProject,
  onClose,
  onInquireSimilar,
}: ProjectPreviewModalProps) {
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');

  useEffect(() => {
    setViewport('desktop');
  }, [project?.id]);

  const currentIndex = project
    ? projectsInView.findIndex((item) => item.id === project.id)
    : -1;
  const hasMultiple = projectsInView.length > 1 && currentIndex !== -1;

  const handlePrev = () => {
    if (!hasMultiple) return;
    const prevIndex = (currentIndex - 1 + projectsInView.length) % projectsInView.length;
    onSelectProject(projectsInView[prevIndex]);
  };

  const handleNext = () => {
    if (!hasMultiple) return;
    const nextIndex = (currentIndex + 1) % projectsInView.length;
    onSelectProject(projectsInView[nextIndex]);
  };

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && hasMultiple) {
        const prevIndex = (currentIndex - 1 + projectsInView.length) % projectsInView.length;
        onSelectProject(projectsInView[prevIndex]);
      }
      if (e.key === 'ArrowRight' && hasMultiple) {
        const nextIndex = (currentIndex + 1) % projectsInView.length;
        onSelectProject(projectsInView[nextIndex]);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose, hasMultiple, currentIndex, projectsInView, onSelectProject]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="preview-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="preview-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#03050B]/90 backdrop-blur-md p-3 sm:p-6 overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            key="preview-modal-panel"
            initial={{ opacity: 0, y: 36, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-5xl rounded-2xl bg-[#0B1222] border border-slate-700/80 text-white shadow-2xl shadow-blue-950/40 overflow-hidden my-auto max-h-[92vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Polished Top Showcase Bar */}
            <div className="px-5 sm:px-7 py-4 border-b border-slate-800/90 bg-[#0D1528] flex flex-wrap items-center justify-between gap-4">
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
                  {hasMultiple && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums text-slate-400">
                        {currentIndex + 1} / {projectsInView.length}
                      </span>
                    </>
                  )}
                </div>
                <h3
                  id="preview-modal-title"
                  className="font-display text-lg sm:text-xl font-bold text-white truncate"
                >
                  {project.title}
                </h3>
              </div>

              <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
                {/* Prev / Next Design Navigation */}
                {hasMultiple && (
                  <div className="inline-flex items-center gap-1 mr-1">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous website design"
                      className="w-9 h-9 inline-flex items-center justify-center rounded-lg bg-[#050811] hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next website design"
                      className="w-9 h-9 inline-flex items-center justify-center rounded-lg bg-[#050811] hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}

                {/* Desktop / Mobile Viewport Toggle */}
                <div className="inline-flex items-center p-1 rounded-lg bg-[#050811] border border-slate-800">
                  <button
                    type="button"
                    onClick={() => setViewport('desktop')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      viewport === 'desktop'
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    <Monitor className="w-3.5 h-3.5" />
                    Desktop
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewport('mobile')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      viewport === 'mobile'
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                    Mobile
                  </button>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close website preview"
                  className="w-10 h-10 inline-flex items-center justify-center rounded-lg bg-[#050811] hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Showcase Viewport Canvas with Subtle Accent Glow */}
            <div className="relative p-5 sm:p-8 overflow-y-auto bg-[#050811] flex-1">
              <div
                aria-hidden="true"
                style={{
                  background: `radial-gradient(circle at 50% 0%, ${project.theme.accentBg}22, transparent 65%)`,
                }}
                className="pointer-events-none absolute inset-0"
              />

              <motion.div
                key={`${project.id}-${viewport}`}
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                <ProjectMockupCanvas project={project} viewport={viewport} />
              </motion.div>

              {/* Clean Design Highlights & Included Architecture */}
              <div className="relative mt-6 pt-5 border-t border-slate-800/80 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                <div className="md:col-span-7">
                  <p className="text-xs font-medium text-slate-400 mb-1">{project.kicker}</p>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    {project.mockupSubhead}
                  </p>
                </div>
                <div className="md:col-span-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-300 md:justify-end">
                  {project.deliverables.map((item) => (
                    <span key={item} className="inline-flex items-center gap-1.5">
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: project.theme.accentBg }}
                        aria-hidden="true"
                      />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Showcase Action Bar */}
            <div className="px-5 sm:px-7 py-4 border-t border-slate-800 bg-[#0D1528] flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-slate-400">
                Agency {project.statusLabel.toLowerCase()} demonstrating responsive layout &amp;
                custom styling.
              </p>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={project.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-200 hover:text-white bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  Visit Website
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <a
                  href={`https://wa.me/923408417716?text=${encodeURIComponent(
                    `Hello Nexora Web Solutions, I saw "${project.title}" (${project.category}) and would like a website like this.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-emerald-300 hover:text-white bg-emerald-600/15 hover:bg-emerald-600 border border-emerald-500/30 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Us
                </a>

                <button
                  type="button"
                  onClick={() => onInquireSimilar(project.title, project.category)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  Build a Similar Website
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
