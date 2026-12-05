import React from 'react';
import { ExternalLink } from 'lucide-react';

const VIDEO_ID = '1yr3HaxaUuYdgL7CDrLvhXOEKTUs-t3HK';

export const ChatbotVideo: React.FC = () => (
  <div className="space-y-3">
    <div>
      <span className="text-xs font-mono-code text-[#B8976C] uppercase tracking-wider block">
        Video
      </span>
      <h3 className="font-display font-normal text-xl text-[#EDE8E1] pt-1">
        The chatbot in about a minute
      </h3>
    </div>

    <div className="bg-[#141312] border border-[#262220] rounded-[2px] p-3 space-y-3">
      <div className="aspect-[9/16] w-full max-w-[320px] mx-auto bg-black rounded-[2px] overflow-hidden">
        <iframe
          src={`https://drive.google.com/file/d/${VIDEO_ID}/preview`}
          title="Chatbot video summary"
          className="w-full h-full border-0"
          loading="lazy"
          allow="autoplay; fullscreen"
          allowFullScreen
        />
      </div>

      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-xs font-mono-code text-[#EDE8E1]">Chatbot video summary</div>
          <div className="text-[11px] text-[#8E867E]">About 1.5 minutes, with captions</div>
        </div>
        <a
          href={`https://drive.google.com/file/d/${VIDEO_ID}/view`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[11px] font-mono-code text-[#C8442C] hover:text-[#D94E35] shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C8442C]"
        >
          <span>Open in new tab</span>
          <ExternalLink className="w-3 h-3" aria-hidden="true" />
        </a>
      </div>
    </div>

    <p className="text-[12px] leading-relaxed text-[#8E867E]">
      A first version, stated plainly. It checks that answers stay faithful to their sources, not whether the science itself is right.
    </p>
  </div>
);
