import React from 'react';
import { BadgeCheck, ArrowUpRight, ExternalLink } from 'lucide-react';
import { CERTIFICATES } from '../data/portfolioData';

export const CertificationsSection: React.FC = () => {
  return (
    <section id="certifications" className="py-24 md:py-32 bg-[#181716] border-b border-[#24211E] relative transition-colors duration-500 ease-in-out">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-8 border-b border-[#262220] mb-12">
          <div className="flex items-center space-x-2">
            <BadgeCheck className="w-4 h-4 text-[#C8442C]" />
            <h2 className="font-display text-3xl sm:text-4xl text-[#EDE8E1] tracking-tight">
              Certifications & Credentials
            </h2>
          </div>
          <span className="font-mono-code text-xs text-[#8E867E]">
            {CERTIFICATES.length} Verified Credentials
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CERTIFICATES.map((cert, idx) => (
            <div
              key={idx}
              className="group relative bg-[#141312] border border-[#262220] hover:border-[#B8976C] hover:shadow-[0_10px_25px_-8px_rgba(0,0,0,0.8),0_0_16px_rgba(184,151,108,0.15)] rounded-sm p-4 flex flex-col justify-between transition-all duration-300"
            >
              <a
                href={cert.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="space-y-2 focus:outline-none"
                aria-label={`Open ${cert.title} certificate`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="font-mono-code text-[11px] text-[#A8A096] uppercase tracking-wider">
                    {cert.issuer}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#7A726A] group-hover:text-[#B8976C] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform flex-shrink-0" />
                </div>
                <h4 className="font-display text-base text-[#EDE8E1] group-hover:text-white transition-colors leading-snug">
                  {cert.title}
                </h4>
              </a>

              <div className="mt-4 pt-3 border-t border-[#211E1C] flex items-center justify-between text-xs font-mono-code">
                <div className="flex items-center space-x-1.5 text-[#B8976C]">
                  <BadgeCheck className="w-3.5 h-3.5 text-[#C8442C]" />
                  <span className="text-[11px] text-[#A8A096]">Verified</span>
                </div>
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-1 text-[11px] text-[#8E867E] hover:text-[#B8976C] transition-colors"
                  aria-label={`Verify ${cert.title} on issuer site`}
                >
                  <span>Verify</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
