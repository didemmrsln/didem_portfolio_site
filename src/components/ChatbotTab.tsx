import React from 'react';
import { ExternalLink } from 'lucide-react';

type KindType = 'code' | 'llm' | 'rule';

interface ChatbotStep {
  dot: string;
  title?: string;
  meta?: string;
  kind?: { label: string; type: KindType };
  description: string;
  isEnd?: boolean;
}

const KIND_STYLES: Record<KindType, string> = {
  code: 'text-[#8A9A7B] border-[#3b4635]',
  llm: 'text-[#C8442C] border-[#5a2c22]',
  rule: 'text-[#7A8A94] border-[#38424a]',
};

const ASK_STEPS: ChatbotStep[] = [
  {
    dot: '1',
    title: 'You ask',
    meta: '(page, English or Turkish)',
    description: 'Pick an example or type a question about a supplement pair.',
  },
  {
    dot: '2',
    title: 'Find the evidence',
    kind: { label: 'CODE', type: 'code' },
    description: 'The API searches the verified claims and picks a mix of relation types, at most two per study.',
  },
  {
    dot: '3',
    title: 'Count it',
    kind: { label: 'CODE', type: 'code' },
    description: 'The summary is computed by code: N primary studies and M reviews reported, with sources.',
  },
  {
    dot: '4',
    title: 'Optional narrative',
    kind: { label: 'LLM', type: 'llm' },
    description: 'A model can phrase the evidence in plain language, only from that evidence, within a daily call limit.',
  },
  {
    dot: '5',
    title: "Answer or honest 'not found'",
    description: 'Sources attached. If nothing verified exists, it says so.',
    isEnd: true,
  },
];

const RUN_STEPS: ChatbotStep[] = [
  {
    dot: '1',
    title: 'API on Render, page on Streamlit.',
    description: 'The API has a /health check. The free tier sleeps when idle, so the first request after a break can take about a minute.',
  },
  {
    dot: '2',
    title: 'A daily cap on model calls',
    description: '30 narrative calls a day. The counter lives in memory and resets on restart; there is no per-visitor limit.',
  },
  {
    dot: '3',
    title: 'Question log',
    description: 'Kept on temporary disk, not a permanent record.',
  },
];

const AUTOMATION_STEPS: ChatbotStep[] = [
  {
    dot: '1',
    description: 'A scheduled job runs daily and collects new candidate studies into a staging area apart from the live library: open-access and retraction checks, duplicates removed.',
  },
  {
    dot: '2',
    description: 'Next: weekly batches of claim extraction, exact-quote checks and two judges; passed claims go live in labelled batches that can be rolled back; a person audits a random sample every month.',
  },
];

const ChatbotStepList: React.FC<{ steps: ChatbotStep[] }> = ({ steps }) => (
  <ol className="list-none m-0 p-0 flex flex-col">
    {steps.map((step, index) => {
      const isLast = index === steps.length - 1;
      return (
        <li
          key={step.dot}
          className={`grid grid-cols-[22px_1fr] gap-2.5 relative ${isLast ? 'pb-0' : 'pb-3.5'}`}
        >
          {!isLast && (
            <span
              aria-hidden="true"
              className="absolute left-[10px] top-[22px] bottom-0 w-[1px] bg-[#262220]"
            />
          )}
          <div
            aria-hidden="true"
            className={`w-[21px] h-[21px] rounded-full border border-[#B8976C] grid place-items-center font-mono-code text-[11px] leading-none ${
              step.isEnd ? 'bg-[#B8976C] text-[#141414]' : 'bg-[#141414] text-[#B8976C]'
            }`}
          >
            {step.dot}
          </div>
          <div className="min-w-0">
            {step.title && (
              <div className="text-[14px] leading-snug text-[#EDE8E1]">
                {step.title}
                {step.meta && (
                  <span className="ml-1.5 text-[12px] text-[#8E867E]">{step.meta}</span>
                )}
                {step.kind && (
                  <span
                    className={`inline-block ml-1.5 font-mono-code text-[9.5px] leading-none tracking-[0.1em] px-[5px] py-[3px] rounded-[2px] align-middle border ${KIND_STYLES[step.kind.type]}`}
                  >
                    {step.kind.label}
                  </span>
                )}
              </div>
            )}
            <div
              className={`leading-relaxed ${
                step.title ? 'text-[12.5px] text-[#8E867E] mt-0.5' : 'text-[13px] text-[#A8A096]'
              }`}
            >
              {step.description}
            </div>
          </div>
        </li>
      );
    })}
  </ol>
);

export const ChatbotTab: React.FC = () => {
  return (
    <div className="space-y-5">
      {/* Header */}
      <div>
        <div className="font-mono-code text-[11px] leading-none tracking-[0.14em] uppercase text-[#B8976C]">
          Part 2 · serving the answers
        </div>
        <h3 className="font-display font-normal text-2xl sm:text-[26px] leading-tight text-[#EDE8E1] mt-2">
          From a question to a sourced answer
        </h3>
        <p className="text-[14px] leading-relaxed text-[#A8A096] mt-1.5 max-w-[760px]">
          A thin web page on top of an API. Every answer is built from the verified library, never from the open web.
        </p>
      </div>

      {/* Three lanes */}
      <div className="grid grid-cols-1 min-[860px]:grid-cols-[1.25fr_1fr_1fr] gap-3.5 items-stretch">
        <section className="bg-[#141312] border border-[#4a2a22] rounded-[2px] p-4 pb-[18px] min-w-0">
          <h4 className="font-display font-normal text-[20px] leading-snug text-[#EDE8E1] mb-3.5">
            What happens when you ask
          </h4>
          <ChatbotStepList steps={ASK_STEPS} />
        </section>

        <section className="bg-[#141312] border border-[#262220] rounded-[2px] p-4 pb-[18px] min-w-0">
          <h4 className="font-display font-normal text-[20px] leading-snug text-[#EDE8E1] mb-3.5">
            How it is run
          </h4>
          <ChatbotStepList steps={RUN_STEPS} />
        </section>

        <section className="bg-[#141312] border border-[#262220] rounded-[2px] p-4 pb-[18px] min-w-0">
          <h4 className="font-display font-normal text-[20px] leading-snug text-[#EDE8E1] mb-3.5">
            Automating the library
          </h4>
          <ChatbotStepList steps={AUTOMATION_STEPS} />
        </section>
      </div>

      {/* Note */}
      <div className="bg-[#141312] border border-[#262220] rounded-[2px] px-4 py-3 font-mono-code text-[11px] leading-relaxed tracking-[0.04em] text-[#A8A096]">
        Answers are a source lookup, not advice. NOT HEALTH ADVICE.
      </div>

      {/* Primary CTA */}
      <div className="bg-[#141312] border border-[#4a2a22] rounded-[2px] p-5 flex flex-col items-start gap-2.5">
        <a
          href="https://dose-of-reality.streamlit.app"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#C8442C] hover:bg-[#D94E35] text-white font-mono-code text-xs uppercase tracking-[0.12em] rounded-[2px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EDE8E1] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141312]"
        >
          <span>View live chatbot</span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
        <p className="text-xs leading-relaxed text-[#8E867E]">
          Opens the full Streamlit app: research dashboard, RAG system, chatbot, roadmap.
        </p>
      </div>
    </div>
  );
};
