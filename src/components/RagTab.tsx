import React from 'react';
import { Code2, ExternalLink, FileText } from 'lucide-react';
import { RagVideo } from './RagVideo';

type KindType = 'code' | 'llm' | 'rule';

interface StepItem {
  dot: string;
  title: string;
  kind?: { label: string; type: KindType };
  description: string;
  isEnd?: boolean;
}

const KIND_STYLES: Record<KindType, string> = {
  code: 'text-[#8A9A7B] border-[#3b4635]',
  llm: 'text-[#C8442C] border-[#5a2c22]',
  rule: 'text-[#7A8A94] border-[#38424a]',
};

const BUILD_STEPS: StepItem[] = [
  {
    dot: '1',
    title: 'Find candidate studies',
    kind: { label: 'AGENT', type: 'llm' },
    description: 'Collector agent searches PubMed and open sources for each supplement pair.',
  },
  {
    dot: '2',
    title: 'Download the page itself',
    kind: { label: 'CODE', type: 'code' },
    description: 'A script saves the source text. The model never touches it.',
  },
  {
    dot: '3',
    title: 'Exact-quote check',
    kind: { label: 'CODE', type: 'code' },
    description: 'Is the quote really in the downloaded text, word for word?',
  },
  {
    dot: '4',
    title: 'Two judges',
    kind: { label: 'LLM', type: 'llm' },
    description: 'Does the text support the claim? Judged against a written codebook.',
  },
  {
    dot: '5',
    title: 'Clean-up rules',
    kind: { label: 'RULES', type: 'rule' },
    description: 'Retracted papers out. Reports of the same study counted once. Reviews counted apart from primary studies.',
  },
  {
    dot: '✓',
    title: 'Verified database',
    description: 'Only claims that passed both checks.',
    isEnd: true,
  },
];

const RETRIEVAL_STEPS: StepItem[] = [
  {
    dot: '1',
    title: 'Embed verified claims',
    kind: { label: 'CODE', type: 'code' },
    description: 'Stored in a vector database.',
  },
  {
    dot: '2',
    title: 'Pick the evidence',
    kind: { label: 'RULES', type: 'rule' },
    description: 'Mix of relation types, at most two claims per study, at most 16 in total.',
  },
  {
    dot: '3',
    title: 'Standard or Detailed',
    description: 'Two verification levels. Detailed needs both judges to agree.',
    isEnd: true,
  },
];

const GENERATION_STEPS: StepItem[] = [
  {
    dot: '1',
    title: 'Answer from the evidence',
    kind: { label: 'LLM', type: 'llm' },
    description: 'No web search, no memory of its own.',
  },
  {
    dot: '2',
    title: 'Fixed format',
    description: '"N primary studies and M reviews reported…", with sources attached.',
  },
  {
    dot: '3',
    title: 'Or an honest "not found"',
    description: '"No verified evidence in the scanned sources."',
    isEnd: true,
  },
];

const RAG_LINKS = [
  {
    label: 'View RAG dashboard',
    href: '/rag-dashboard.html',
    format: 'WEB',
    kind: 'web' as const,
  },
  {
    label: 'RAG code (GitHub)',
    href: 'https://github.com/didemmrsln/dose-of-reality-rag-showcase',
    format: 'CODE',
    kind: 'code' as const,
  },
  {
    label: 'Short report (PDF)',
    href: '/Dose_of_Reality_RAG_Short_Report.pdf',
    format: 'PDF',
    kind: 'pdf' as const,
  },
];

const StepList: React.FC<{ steps: StepItem[] }> = ({ steps }) => (
  <ol className="list-none m-0 p-0 flex flex-col">
    {steps.map((step, index) => {
      const isLast = index === steps.length - 1;
      return (
        <li
          key={step.title}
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
            <div className="text-[14px] leading-snug text-[#EDE8E1]">
              {step.title}
              {step.kind && (
                <span
                  className={`inline-block ml-1.5 font-mono-code text-[9.5px] leading-none tracking-[0.1em] px-[5px] py-[3px] rounded-[2px] align-middle border ${KIND_STYLES[step.kind.type]}`}
                >
                  {step.kind.label}
                </span>
              )}
            </div>
            <div className="text-[12.5px] leading-relaxed text-[#8E867E] mt-0.5">
              {step.description}
            </div>
          </div>
        </li>
      );
    })}
  </ol>
);

export const RagTab: React.FC = () => {
  return (
    <div className="space-y-5">
      {/* Why two boxes */}
      <div className="grid grid-cols-1 min-[860px]:grid-cols-2 gap-3">
        <div className="bg-[#141312] border border-[#262220] rounded-[2px] px-4 py-3.5 text-[13.5px] leading-relaxed text-[#A8A096]">
          <strong className="block font-mono-code font-semibold text-[11px] leading-none tracking-[0.12em] uppercase mb-2 text-[#8E867E]">
            A plain LLM
          </strong>
          Answers from its training data or whatever it finds on the web. I can&apos;t tell which source a sentence came from.
        </div>
        <div className="bg-[#141312] border border-[#262220] rounded-[2px] px-4 py-3.5 text-[13.5px] leading-relaxed text-[#A8A096]">
          <strong className="block font-mono-code font-semibold text-[11px] leading-none tracking-[0.12em] uppercase mb-2 text-[#C8442C]">
            This RAG
          </strong>
          Answers only from sources I collected and verified, and every claim can be traced back to its source. It reduces hallucination; it doesn&apos;t remove it.
        </div>
      </div>

      {/* Three lanes */}
      <div className="grid grid-cols-1 min-[860px]:grid-cols-[1.25fr_1fr_1fr] gap-3.5 items-stretch">
        <section className="bg-[#141312] border border-[#262220] rounded-[2px] p-4 pb-[18px] relative min-w-0">
          <div className="font-mono-code text-[10.5px] leading-none tracking-[0.13em] uppercase text-[#B8976C]">
            Step 1 · before retrieval
          </div>
          <h3 className="font-display font-normal text-[20px] leading-snug text-[#EDE8E1] mt-1 mb-0.5">
            Build the library
          </h3>
          <p className="mt-1.5 mb-3.5 text-[12.5px] text-[#8E867E]">
            Most of the work happens here.
          </p>
          <StepList steps={BUILD_STEPS} />
        </section>

        <section className="bg-[#141312] border border-[#4a2a22] rounded-[2px] p-4 pb-[18px] relative min-w-0">
          <span
            aria-hidden="true"
            className="absolute top-3.5 right-3.5 font-mono-code font-semibold text-[11px] leading-none text-white bg-[#C8442C] px-[7px] py-[4px] rounded-[2px] tracking-[0.06em]"
          >
            R
          </span>
          <div className="font-mono-code text-[10.5px] leading-none tracking-[0.13em] uppercase text-[#B8976C]">
            Step 2
          </div>
          <h3 className="font-display font-normal text-[20px] leading-snug text-[#EDE8E1] mt-1 mb-0.5 pr-8">
            Retrieval
          </h3>
          <p className="mt-1.5 mb-3.5 text-[12.5px] text-[#8E867E]">
            Find the right evidence for the question.
          </p>
          <StepList steps={RETRIEVAL_STEPS} />
        </section>

        <section className="bg-[#141312] border border-[#4a2a22] rounded-[2px] p-4 pb-[18px] relative min-w-0">
          <span
            aria-hidden="true"
            className="absolute top-3.5 right-3.5 font-mono-code font-semibold text-[11px] leading-none text-white bg-[#C8442C] px-[7px] py-[4px] rounded-[2px] tracking-[0.06em]"
          >
            G
          </span>
          <div className="font-mono-code text-[10.5px] leading-none tracking-[0.13em] uppercase text-[#B8976C]">
            Step 3
          </div>
          <h3 className="font-display font-normal text-[20px] leading-snug text-[#EDE8E1] mt-1 mb-0.5 pr-8">
            Generation
          </h3>
          <p className="mt-1.5 mb-3.5 text-[12.5px] text-[#8E867E]">
            Write the answer, only from that evidence.
          </p>
          <StepList steps={GENERATION_STEPS} />
        </section>
      </div>

      {/* Evaluation block */}
      <section className="bg-[#141312] border border-[#262220] rounded-[2px] p-4 sm:px-[18px]">
        <div className="font-mono-code text-[11px] leading-none tracking-[0.14em] uppercase text-[#B8976C]">
          Step 4 · across all three
        </div>
        <h3 className="font-display font-normal text-[20px] leading-snug text-[#EDE8E1] mt-1.5">
          Evaluation
        </h3>
        <div className="grid grid-cols-1 min-[860px]:grid-cols-3 gap-3 mt-3">
          <div className="border-t border-[#262220] pt-2.5 min-w-0">
            <strong className="block text-[13.5px] font-semibold text-[#EDE8E1] mb-1">
              Three-way comparison
            </strong>
            <span className="block text-[12.5px] leading-relaxed text-[#8E867E]">
              Same questions to the RAG, Perplexity and a plain LLM; a no-abstract control was run but not scored. Claim-to-source check: RAG 10/16, Perplexity 7/14, plain LLM 5/14.
            </span>
          </div>
          <div className="border-t border-[#262220] pt-2.5 min-w-0">
            <strong className="block text-[13.5px] font-semibold text-[#EDE8E1] mb-1">
              Judges from different model families
            </strong>
            <span className="block text-[12.5px] leading-relaxed text-[#8E867E]">
              Four models from three companies judged the same claims. A written codebook raised agreement across all of them.
            </span>
          </div>
          <div className="border-t border-[#262220] pt-2.5 min-w-0">
            <strong className="block text-[13.5px] font-semibold text-[#EDE8E1] mb-1">
              What it doesn&apos;t show
            </strong>
            <span className="block text-[12.5px] leading-relaxed text-[#8E867E]">
              Small sample, early library, judges are LLMs too. A direction, not proof. Next: a human-labelled sample.
            </span>
          </div>
        </div>
      </section>

      <RagVideo />

      {/* Deliverables link row */}
      <div className="space-y-3 pt-1">
        <span className="text-xs font-mono-code text-[#8E867E] uppercase tracking-wider block">
          Associated Deliverables &amp; Sources
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {RAG_LINKS.map((item) => (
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

      {/* Footer note */}
      <div className="pt-3.5 border-t border-[#262220] font-mono-code text-[11px] leading-[1.6] text-[#8E867E]">
        Faithfulness to sources, not scientific truth. Population-level literature mapping, not health advice.
      </div>
    </div>
  );
};
