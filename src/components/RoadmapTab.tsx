import React from 'react';

export const RoadmapTab: React.FC = () => {
  return (
    <section className="space-y-4">
      <div>
        <div className="font-mono-code text-[11px] leading-none tracking-[0.14em] uppercase text-[#B8976C]">
          Roadmap
        </div>
        <h3 className="font-display font-normal text-[24px] leading-snug text-[#EDE8E1] mt-1.5 mb-1">
          What we did, what we aim
        </h3>
        <p className="text-[14px] leading-relaxed text-[#A8A096] max-w-[760px]">
          The library so far was built step by step, with me in the loop. The next stage automates it, with people checking samples instead of every item.
        </p>
      </div>

      <div className="grid grid-cols-1 min-[561px]:grid-cols-2 min-[981px]:grid-cols-4 gap-3">
        {/* Now */}
        <div className="bg-[#141312] border border-[#262220] rounded-[2px] px-3.5 pt-3.5 pb-3 min-w-0">
          <h4 className="font-mono-code font-semibold text-[11px] leading-none tracking-[0.14em] uppercase text-[#C8442C] mb-2.5">
            Now
          </h4>
          <ul className="list-none m-0 p-0 flex flex-col gap-[9px]">
            <li className="text-[13px] leading-relaxed text-[#A8A096] pl-3 relative before:content-[''] before:absolute before:left-0 before:top-[9px] before:w-[5px] before:h-[1px] before:bg-[#8E867E]">
              <strong className="text-[#EDE8E1] font-medium">Automation stage.</strong> Daily collection of new candidate studies, open-access and retraction checks, duplicate removal, into a staging area apart from the live library.
            </li>
            <li className="text-[13px] leading-relaxed text-[#A8A096] pl-3 relative before:content-[''] before:absolute before:left-0 before:top-[9px] before:w-[5px] before:h-[1px] before:bg-[#8E867E]">
              <strong className="text-[#EDE8E1] font-medium">Weekly sample</strong> of candidates for a human relevance check.
            </li>
            <li className="text-[13px] leading-relaxed text-[#A8A096] pl-3 relative before:content-[''] before:absolute before:left-0 before:top-[9px] before:w-[5px] before:h-[1px] before:bg-[#8E867E]">
              <strong className="text-[#EDE8E1] font-medium">Phone-friendly web design</strong> for the question page
              <span className="inline-block ml-1.5 font-mono-code text-[9.5px] leading-none tracking-[0.08em] px-[5px] py-[3px] border border-[#4a2a22] text-[#C8442C] rounded-[2px] align-middle">
                IN PROGRESS
              </span>
            </li>
          </ul>
        </div>

        {/* Next */}
        <div className="bg-[#141312] border border-[#262220] rounded-[2px] px-3.5 pt-3.5 pb-3 min-w-0">
          <h4 className="font-mono-code font-semibold text-[11px] leading-none tracking-[0.14em] uppercase text-[#B8976C] mb-2.5">
            Next
          </h4>
          <ul className="list-none m-0 p-0 flex flex-col gap-[9px]">
            <li className="text-[13px] leading-relaxed text-[#A8A096] pl-3 relative before:content-[''] before:absolute before:left-0 before:top-[9px] before:w-[5px] before:h-[1px] before:bg-[#8E867E]">
              <strong className="text-[#EDE8E1] font-medium">Automatic relevance filter,</strong> checked monthly on a random sample. Wrong calls become new rules.
            </li>
            <li className="text-[13px] leading-relaxed text-[#A8A096] pl-3 relative before:content-[''] before:absolute before:left-0 before:top-[9px] before:w-[5px] before:h-[1px] before:bg-[#8E867E]">
              <strong className="text-[#EDE8E1] font-medium">Automatic claim extraction, exact-quote check and two judges</strong> in weekly batches.
            </li>
            <li className="text-[13px] leading-relaxed text-[#A8A096] pl-3 relative before:content-[''] before:absolute before:left-0 before:top-[9px] before:w-[5px] before:h-[1px] before:bg-[#8E867E]">
              <strong className="text-[#EDE8E1] font-medium">Passed claims go live in batches and are embedded,</strong> each batch labelled so it can be rolled back.
            </li>
            <li className="text-[13px] leading-relaxed text-[#A8A096] pl-3 relative before:content-[''] before:absolute before:left-0 before:top-[9px] before:w-[5px] before:h-[1px] before:bg-[#8E867E]">
              <strong className="text-[#EDE8E1] font-medium">Human-labelled sample</strong> of claims, automated tests on every push, a larger evaluation set.
            </li>
            <li className="text-[13px] leading-relaxed text-[#A8A096] pl-3 relative before:content-[''] before:absolute before:left-0 before:top-[9px] before:w-[5px] before:h-[1px] before:bg-[#8E867E]">
              <strong className="text-[#EDE8E1] font-medium">Mobile app:</strong> look up a newly added vitamin or supplement from the phone.
            </li>
          </ul>
        </div>

        {/* Always */}
        <div className="bg-[#141312] border border-[#262220] rounded-[2px] px-3.5 pt-3.5 pb-3 min-w-0">
          <h4 className="font-mono-code font-semibold text-[11px] leading-none tracking-[0.14em] uppercase text-[#8A9A7B] mb-2.5">
            Always
          </h4>
          <ul className="list-none m-0 p-0 flex flex-col gap-[9px]">
            <li className="text-[13px] leading-relaxed text-[#A8A096] pl-3 relative before:content-[''] before:absolute before:left-0 before:top-[9px] before:w-[5px] before:h-[1px] before:bg-[#8E867E]">
              <strong className="text-[#EDE8E1] font-medium">A person audits a random sample</strong> of what went live, every month.
            </li>
            <li className="text-[13px] leading-relaxed text-[#A8A096] pl-3 relative before:content-[''] before:absolute before:left-0 before:top-[9px] before:w-[5px] before:h-[1px] before:bg-[#8E867E]">
              <strong className="text-[#EDE8E1] font-medium">A batch can be pulled back</strong> if the audit finds too many errors.
            </li>
            <li className="text-[13px] leading-relaxed text-[#A8A096] pl-3 relative before:content-[''] before:absolute before:left-0 before:top-[9px] before:w-[5px] before:h-[1px] before:bg-[#8E867E]">
              <strong className="text-[#EDE8E1] font-medium">Answers say how a source was verified:</strong> in the first, hands-on phase, or automatically and sample-audited.
            </li>
            <li className="text-[13px] leading-relaxed text-[#A8A096] pl-3 relative before:content-[''] before:absolute before:left-0 before:top-[9px] before:w-[5px] before:h-[1px] before:bg-[#8E867E]">
              <strong className="text-[#EDE8E1] font-medium">Answers come only from verified sources.</strong> A source lookup, not a recommendation, not health advice.
            </li>
          </ul>
        </div>

        {/* Later */}
        <div className="bg-[#141312] border border-[#262220] rounded-[2px] px-3.5 pt-3.5 pb-3 min-w-0">
          <h4 className="font-mono-code font-semibold text-[11px] leading-none tracking-[0.14em] uppercase text-[#7A8A94] mb-2.5">
            Later
          </h4>
          <ul className="list-none m-0 p-0 flex flex-col gap-[9px]">
            <li className="text-[13px] leading-relaxed text-[#A8A096] pl-3 relative before:content-[''] before:absolute before:left-0 before:top-[9px] before:w-[5px] before:h-[1px] before:bg-[#8E867E]">
              <strong className="text-[#EDE8E1] font-medium">Scale:</strong> many more abstracts, an expert-approved ingredient list, grading of evidence strength.
            </li>
            <li className="text-[13px] leading-relaxed text-[#A8A096] pl-3 relative before:content-[''] before:absolute before:left-0 before:top-[9px] before:w-[5px] before:h-[1px] before:bg-[#8E867E]">
              <strong className="text-[#EDE8E1] font-medium">Drug–supplement interactions,</strong> kept separate from the supplement pairs.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};
