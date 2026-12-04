import React from 'react';
import { ExternalLink, FileText, Presentation, Video, Code2, Download } from 'lucide-react';
import { FeaturedProject } from '../types';
import { DoseVideos } from './DoseVideos';
import { DoseOfRealityOverview } from './DoseOfRealityOverview';

interface DoseAnalysisTabProps {
  project: FeaturedProject;
  onClose: () => void;
  onOpenDocModal: (type: 'report' | 'presentation') => void;
}

const getDeliverableIcon = (format?: string, type?: string) => {
  if (format === 'PPTX' || type === 'presentation') return <Presentation className="w-4 h-4 text-[#C8442C]" />;
  if (format === 'VIDEO' || type === 'video') return <Video className="w-4 h-4 text-[#B8976C]" />;
  if (format === 'CODE' || type === 'github') return <Code2 className="w-4 h-4 text-[#8E867E]" />;
  return <FileText className="w-4 h-4 text-[#EDE8E1]" />;
};

export const DoseAnalysisTab: React.FC<DoseAnalysisTabProps> = ({
  project,
  onClose,
  onOpenDocModal,
}) => {
  return (
    <div className="space-y-8">
      {/* Description */}
      <div className="space-y-3 text-sm sm:text-base text-[#A8A096] font-sans leading-relaxed">
        <h3 className="font-mono-code text-xs text-[#8E867E] uppercase tracking-wider">
          Overview & Scope
        </h3>
        <p className="leading-relaxed">{project.description}</p>
      </div>

      {/* Key Findings (if available) */}
      {project.keyFindings && (
        <div className="space-y-3">
          <h3 className="font-mono-code text-xs text-[#8E867E] uppercase tracking-wider">
            Key Empirical Metrics
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 bg-[#121110] border border-[#262220] rounded-sm">
            {project.keyFindings.map((finding, idx) => (
              <div key={idx} className="space-y-1">
                <div className="text-[11px] font-mono-code text-[#8E867E] truncate">{finding.label}</div>
                <div className="font-display text-2xl text-[#EDE8E1]">{finding.value}</div>
                <div className="text-[10px] text-[#736B63] leading-tight">{finding.subtext}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tags */}
      <div className="space-y-2">
        <span className="text-xs font-mono-code text-[#8E867E] uppercase tracking-wider block">
          Tags & Methods
        </span>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag, idx) => (
            <span
              key={idx}
              className="px-3 py-1 bg-[#1C1A18] text-[#C5BEB5] text-xs font-mono-code border border-[#2E2925] rounded-sm"
            >
              {tag.startsWith('[') ? tag : `#${tag}`}
            </span>
          ))}
        </div>
      </div>

      <DoseVideos />

      {/* Project Links / Deliverables */}
      <div className="space-y-3">
        <span className="text-xs font-mono-code text-[#8E867E] uppercase tracking-wider block">
          Associated Deliverables & Sources (PPT / Word / Video / Pipeline)
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {project.links.map((link, idx) => {
            const isPdf = link.url.endsWith('.pdf');
            const isReport = isPdf && link.url.includes('Report');
            const isPresentation = isPdf && (link.url.includes('Presentation') || link.type === 'presentation');

            return (
              <div
                key={idx}
                className="flex items-start justify-between p-3 bg-[#141312] border border-[#302B27] hover:border-[#B8976C] rounded-sm transition-colors group"
              >
                <div
                  className="flex items-start space-x-3 cursor-pointer flex-1"
                  onClick={() => {
                    if (isReport && project.id === 'dose-of-reality') {
                      window.open(link.url, '_blank', 'noopener,noreferrer');
                    } else if (isReport) {
                      onOpenDocModal('report');
                    } else if (isPresentation) {
                      onOpenDocModal('presentation');
                    } else if (link.url.startsWith('#')) {
                      onClose();
                      const el = document.querySelector(link.url);
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    } else if (link.url.startsWith('http')) {
                      window.open(link.url, '_blank', 'noopener,noreferrer');
                    }
                  }}
                >
                  <div className="mt-0.5">{getDeliverableIcon(link.format, link.type)}</div>
                  <div>
                    <div className="text-xs font-mono-code text-[#EDE8E1] group-hover:text-white flex items-center space-x-2">
                      <span>{link.label}</span>
                      {link.format && (
                        <span className="px-1.5 py-0.2 bg-[#201D1A] text-[9px] text-[#B8976C] border border-[#332D28] rounded-xs">
                          {link.format}
                        </span>
                      )}
                    </div>
                    {link.description && (
                      <p className="text-[11px] text-[#7E776F] pt-0.5 line-clamp-2">{link.description}</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center space-x-1.5 ml-2 shrink-0">
                  {isPdf && (
                    <a
                      href={link.url}
                      download={link.url.replace('/', '')}
                      className="p-1 text-[#7A726A] hover:text-[#B8976C] transition-colors"
                      title="Download PDF"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Download className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {isPdf ? (
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1 text-[#C8442C] opacity-70 group-hover:opacity-100 transition-opacity"
                      title="Open PDF in new tab"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <button
                      onClick={() => {
                        if (link.url.startsWith('http')) window.open(link.url, '_blank', 'noopener,noreferrer');
                      }}
                      className="p-1 text-[#C8442C] opacity-70 group-hover:opacity-100 transition-opacity"
                      title="Open Link"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div id="dose-overview" className="pt-6 border-t border-[#262220]">
        <DoseOfRealityOverview />
      </div>
    </div>
  );
};
