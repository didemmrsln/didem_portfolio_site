import React from 'react';
import { ExternalLink } from 'lucide-react';

const VIDEOS = [
  { id: '1LqJfdmkwRhOHz_c-tnKxHPVQXlkRjdu1', title: 'Short video summary', note: 'About 2 minutes' },
  { id: '1Z5HWV5hL4EWjhWQmNzli-MpTeW8JHVD-', title: 'Full video walkthrough', note: 'About 5 minutes, with captions' },
];

export const DoseVideos: React.FC = () => (
  <div className="space-y-4">
    <div>
      <span className="text-xs font-mono-code text-[#B8976C] uppercase tracking-wider block">Video</span>
      <h3 className="font-display text-xl text-[#EDE8E1] pt-1">The study in two videos</h3>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {VIDEOS.map((v) => (
        <div key={v.id} className="bg-[#141312] border border-[#262220] rounded-sm p-3 space-y-2">
          <div className="aspect-video w-full bg-black rounded-[2px] overflow-hidden">
            <iframe
              src={`https://drive.google.com/file/d/${v.id}/preview`}
              title={v.title}
              className="w-full h-full border-0"
              loading="lazy"
              allow="autoplay; fullscreen"
              allowFullScreen
            />
          </div>
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-xs font-mono-code text-[#EDE8E1]">{v.title}</div>
              <div className="text-[11px] text-[#7E776F]">{v.note}</div>
            </div>
            <a
              href={`https://drive.google.com/file/d/${v.id}/view`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[11px] font-mono-code text-[#C8442C] hover:text-[#D94E35] shrink-0"
            >
              <span>Open in new tab</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      ))}
    </div>
  </div>
);
