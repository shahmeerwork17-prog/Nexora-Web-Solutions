import { PortfolioProject } from '../data/portfolioData';

interface ProjectMockupCanvasProps {
  project: PortfolioProject;
  viewport?: 'desktop' | 'mobile';
  compact?: boolean;
}

export default function ProjectMockupCanvas({
  project,
  viewport = 'desktop',
  compact = false,
}: ProjectMockupCanvasProps) {
  const isMobile = viewport === 'mobile';
  const { theme, layoutStyle } = project;

  const renderHeader = () => (
    <div
      style={{ backgroundColor: theme.headerBg, borderColor: theme.border }}
      className="px-4 py-2.5 border-b flex items-center justify-between text-[11px]"
    >
      <span
        className="font-display font-bold tracking-wider truncate"
        style={{ color: theme.accentText }}
      >
        {project.brandMark}
      </span>
      {!isMobile && (
        <div className="flex items-center gap-3 text-slate-300/80">
          {project.mockupNav.map((nav) => (
            <span key={nav} className="truncate">
              {nav}
            </span>
          ))}
        </div>
      )}
      <span
        style={{ backgroundColor: theme.accentBg, color: theme.ctaText }}
        className="px-2.5 py-0.5 rounded text-[10px] font-semibold whitespace-nowrap shrink-0"
      >
        {project.mockupNav[project.mockupNav.length - 1] || 'Inquire'}
      </span>
    </div>
  );

  const renderHighlightsRow = () => (
    <div
      className={`p-3.5 grid ${
        isMobile ? 'grid-cols-1 gap-2' : 'grid-cols-3 gap-2.5'
      } flex-1`}
    >
      {project.mockupHighlights.map((item) => (
        <div
          key={item.label}
          style={{ backgroundColor: theme.cardBg, borderColor: theme.border }}
          className="p-2.5 rounded-lg border"
        >
          <p className="text-[11px] font-semibold" style={{ color: theme.accentText }}>
            {item.label}
          </p>
          <p className="text-[10px] text-slate-300/80 mt-0.5 leading-snug">{item.detail}</p>
        </div>
      ))}
    </div>
  );

  const renderBody = () => {
    switch (layoutStyle) {
      case 'grid-showcase': {
        const gallery = project.gallery || [];
        const colsClass =
          gallery.length === 4
            ? isMobile
              ? 'grid-cols-2'
              : 'grid-cols-4'
            : isMobile
              ? 'grid-cols-1'
              : 'grid-cols-3';

        return (
          <div style={{ backgroundColor: theme.bg }} className="text-white h-full flex flex-col">
            {renderHeader()}

            <div
              style={{ backgroundColor: theme.headerBg, borderColor: theme.border }}
              className="px-4 pt-3.5 pb-2.5 flex flex-wrap items-center justify-between gap-2 border-b"
            >
              <div className="min-w-0">
                <p className="text-[10px] font-medium" style={{ color: theme.accentText }}>
                  {project.kicker}
                </p>
                <h4
                  className={`font-display font-bold text-white leading-tight ${
                    compact ? 'text-sm' : 'text-base'
                  }`}
                >
                  {project.mockupHeadline}
                </h4>
              </div>
              <span
                style={{ backgroundColor: theme.accentBg, color: theme.ctaText }}
                className="px-2.5 py-1 text-[10px] font-semibold rounded shrink-0"
              >
                {project.mockupCta}
              </span>
            </div>

            <div className={`p-3.5 grid ${colsClass} gap-2.5 flex-1`}>
              {gallery.map((item) => (
                <div
                  key={item.label}
                  style={{ backgroundColor: theme.cardBg, borderColor: theme.border }}
                  className="rounded-lg overflow-hidden border flex flex-col"
                >
                  <div className="aspect-[4/3] bg-slate-900 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.alt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="px-2.5 py-2">
                    <p
                      className="text-[11px] font-semibold truncate"
                      style={{ color: theme.accentText }}
                    >
                      {item.label}
                    </p>
                    {item.priceOrTag && (
                      <p className="text-[10px] text-slate-400 truncate">{item.priceOrTag}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      }

      case 'split-left':
      case 'split-right': {
        const imageFirst = layoutStyle === 'split-right';
        return (
          <div style={{ backgroundColor: theme.bg }} className="text-white h-full flex flex-col">
            {renderHeader()}

            <div
              style={{ backgroundColor: theme.headerBg, borderColor: theme.border }}
              className={`grid ${
                isMobile ? 'grid-cols-1' : 'grid-cols-12'
              } gap-3 p-4 items-center border-b`}
            >
              <div
                className={`${
                  isMobile
                    ? ''
                    : imageFirst
                      ? 'col-span-6 order-2 space-y-1.5'
                      : 'col-span-6 space-y-1.5'
                }`}
              >
                <p className="text-[10px] font-semibold" style={{ color: theme.accentText }}>
                  {project.kicker}
                </p>
                <h4
                  className={`font-display font-bold text-white leading-tight ${
                    compact ? 'text-sm' : 'text-base sm:text-lg'
                  }`}
                >
                  {project.mockupHeadline}
                </h4>
                <p className="text-[11px] text-slate-300/85 leading-snug">
                  {project.mockupSubhead}
                </p>
                <div className="pt-1">
                  <span
                    style={{ backgroundColor: theme.accentBg, color: theme.ctaText }}
                    className="inline-block px-2.5 py-1 text-[10px] font-semibold rounded"
                  >
                    {project.mockupCta}
                  </span>
                </div>
              </div>

              <div
                className={`${
                  isMobile ? 'mt-2' : imageFirst ? 'col-span-6 order-1' : 'col-span-6'
                }`}
              >
                <div
                  style={{ borderColor: theme.border }}
                  className="aspect-[16/10] rounded-lg overflow-hidden border"
                >
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {renderHighlightsRow()}
          </div>
        );
      }

      case 'editorial-list':
        return (
          <div style={{ backgroundColor: theme.bg }} className="text-white h-full flex flex-col">
            {renderHeader()}

            <div
              style={{ borderColor: theme.border }}
              className={`p-4 grid ${
                isMobile ? 'grid-cols-1 gap-3' : 'grid-cols-12 gap-4'
              } items-center border-b`}
            >
              <div className={isMobile ? 'space-y-1.5' : 'col-span-7 space-y-1.5'}>
                <p className="text-[10px] font-medium" style={{ color: theme.accentText }}>
                  {project.kicker}
                </p>
                <h4
                  className={`font-display font-bold text-white leading-tight ${
                    compact ? 'text-sm' : 'text-lg'
                  }`}
                >
                  {project.mockupHeadline}
                </h4>
                <p className="text-[11px] text-slate-300/85 leading-snug">
                  {project.mockupSubhead}
                </p>
              </div>
              <div className={isMobile ? '' : 'col-span-5'}>
                <div
                  style={{ borderColor: theme.border }}
                  className="aspect-[16/10] rounded-lg overflow-hidden border"
                >
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="p-3.5 space-y-1.5 flex-1">
              {project.mockupHighlights.map((item) => (
                <div
                  key={item.label}
                  style={{ backgroundColor: theme.cardBg, borderColor: theme.border }}
                  className="flex items-center justify-between gap-3 px-3 py-2 rounded-md border text-[11px]"
                >
                  <span className="font-semibold" style={{ color: theme.accentText }}>
                    {item.label}
                  </span>
                  <span className="text-[10px] text-slate-300/80 text-right truncate">
                    {item.detail}
                  </span>
                </div>
              ))}
            </div>
          </div>
        );

      case 'hero-overlay':
      default:
        return (
          <div style={{ backgroundColor: theme.bg }} className="text-white h-full flex flex-col">
            {renderHeader()}

            <div className="relative overflow-hidden">
              <div className={compact ? 'h-40' : 'h-56'}>
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div
                style={{
                  background: `linear-gradient(to top, ${theme.bg} 12%, rgba(5,8,17,0.45) 60%, transparent 100%)`,
                }}
                className="absolute inset-0 flex items-end p-4"
              >
                <div className="flex flex-wrap items-end justify-between gap-2 w-full">
                  <div className="max-w-[75%]">
                    <p className="text-[10px] font-medium" style={{ color: theme.accentText }}>
                      {project.kicker}
                    </p>
                    <h4
                      className={`font-display font-bold text-white leading-tight ${
                        compact ? 'text-sm' : 'text-lg'
                      }`}
                    >
                      {project.mockupHeadline}
                    </h4>
                  </div>
                  <span
                    style={{ backgroundColor: theme.accentBg, color: theme.ctaText }}
                    className="px-2.5 py-1 text-[10px] font-semibold rounded shrink-0"
                  >
                    {project.mockupCta}
                  </span>
                </div>
              </div>
            </div>

            {renderHighlightsRow()}
          </div>
        );
    }
  };

  return (
    <div
      className={`rounded-xl overflow-hidden border border-slate-700/80 shadow-xl bg-[#050811] ${
        isMobile ? 'max-w-[340px] mx-auto border-[6px] border-slate-800 rounded-[28px]' : 'w-full'
      }`}
    >
      {isMobile ? (
        <div className="bg-slate-900 px-4 py-2 flex items-center justify-between text-[10px] text-slate-400">
          <span className="font-mono">9:41</span>
          <div className="w-16 h-3 rounded-full bg-slate-800" />
          <span className="font-mono">5G</span>
        </div>
      ) : (
        <div className="bg-[#080D1A] px-3.5 py-2 border-b border-slate-800 flex items-center gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-700" />
            <span className="w-2.5 h-2.5 rounded-full bg-slate-700" />
            <span className="w-2.5 h-2.5 rounded-full bg-slate-700" />
          </div>
          <div className="flex-1 bg-slate-900 rounded px-2.5 py-0.5 text-[10px] font-mono text-slate-400 truncate">
            {project.domainUrl}
          </div>
        </div>
      )}

      <div className={isMobile ? 'min-h-[420px]' : ''}>{renderBody()}</div>
    </div>
  );
}
