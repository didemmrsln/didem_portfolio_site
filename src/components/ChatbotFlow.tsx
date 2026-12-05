import React, { useEffect, useRef, useState } from 'react';
import { ExternalLink } from 'lucide-react';

const FLOW_URL = '/chatbot-flow.html';
const INITIAL_HEIGHT = 1400;

export const ChatbotFlow: React.FC = () => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState<number>(INITIAL_HEIGHT);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.source !== iframeRef.current?.contentWindow) return;
      const data = event.data as { type?: unknown; height?: unknown } | null;
      if (
        data &&
        data.type === 'chatbot-flow-height' &&
        typeof data.height === 'number' &&
        Number.isFinite(data.height) &&
        data.height > 0
      ) {
        setHeight(Math.ceil(data.height));
      }
    };

    window.addEventListener('message', handleMessage);
    return () => {
      window.removeEventListener('message', handleMessage);
    };
  }, []);

  return (
    <div className="space-y-2.5">
      <div className="bg-[#141312] border border-[#262220] rounded-[2px] overflow-hidden">
        <iframe
          ref={iframeRef}
          src={FLOW_URL}
          title="How the chatbot is built and how it answers"
          loading="lazy"
          scrolling="no"
          height={height}
          style={{ height: `${height}px` }}
          className="w-full block border-0 overflow-hidden bg-[#141414]"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-[12px] leading-relaxed text-[#8E867E]">
          Interactive page. Open each stage to see how it is built.
        </p>
        <a
          href={FLOW_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[11px] font-mono-code text-[#C8442C] hover:text-[#D94E35] shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C8442C]"
        >
          <span>Open in new tab</span>
          <ExternalLink className="w-3 h-3" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
};
