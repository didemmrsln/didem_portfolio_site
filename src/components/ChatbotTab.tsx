import React from 'react';
import { Code2, ExternalLink, FileText } from 'lucide-react';
import { ChatbotFlow } from './ChatbotFlow';
import { ChatbotVideo } from './ChatbotVideo';

const CHATBOT_LINKS = [
  {
    label: 'View live chatbot',
    href: 'https://dose-of-reality.streamlit.app',
    format: 'WEB',
    kind: 'web' as const,
  },
  {
    label: 'Deploy code on GitHub',
    href: 'https://github.com/didemmrsln/dose-of-reality-deploy-showcase',
    format: 'CODE',
    kind: 'code' as const,
  },
  {
    label: 'Short report (PDF)',
    href: '/Dose_of_Reality_Chatbot_Short_Report.pdf',
    format: 'PDF',
    kind: 'pdf' as const,
  },
];

export const ChatbotTab: React.FC = () => {
  return (
    <div className="space-y-5">
      {/* Header & short intro */}
      <div>
        <div className="font-mono-code text-[11px] leading-none tracking-[0.14em] uppercase text-[#B8976C]">
          Part 3 · serving the answers
        </div>
        <h3 className="font-display font-normal text-2xl sm:text-[26px] leading-tight text-[#EDE8E1] mt-2">
          From a question to a sourced answer
        </h3>
        <p className="text-[14px] leading-relaxed text-[#A8A096] mt-1.5 max-w-[760px]">
          Part 3 makes the verified library usable: a small page where you pick a question about a supplement pair and get a sourced answer. This is a first version: four supplement pairs, English and Turkish, your own question checked by code. It is a source lookup, not health advice.
        </p>
      </div>

      <ChatbotFlow />

      <ChatbotVideo />

      {/* Deliverables link row */}
      <div className="space-y-3 pt-1">
        <span className="text-xs font-mono-code text-[#8E867E] uppercase tracking-wider block">
          Associated Deliverables &amp; Sources
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {CHATBOT_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-2 p-3 bg-[#141312] border border-[#302B27] hover:border-[#B8976C] rounded-[2px] transition-colors group focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C8442C]"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                {item.kind === 'code' ? (
                  <Code2 className="w-4 h-4 text-[#8E867E] shrink-0" aria-hidden="true" />
                ) : (
                  <FileText className="w-4 h-4 text-[#EDE8E1] shrink-0" aria-hidden="true" />
                )}
                <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                  <span className="text-xs font-mono-code text-[#EDE8E1] group-hover:text-white">
                    {item.label}
                  </span>
                  <span className="px-1.5 py-0.5 bg-[#201D1A] text-[9px] font-mono-code text-[#B8976C] border border-[#332D28] rounded-[2px] leading-none">
                    {item.format}
                  </span>
                </div>
              </div>
              <ExternalLink
                className="w-3.5 h-3.5 text-[#C8442C] opacity-75 group-hover:opacity-100 shrink-0 transition-opacity"
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};
