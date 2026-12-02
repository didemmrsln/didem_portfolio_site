import React from 'react';
import { DoseExplorer } from './DoseExplorer';
import { DoseProductBars } from './DoseProductBars';

const FINDINGS = [
  {
    title: 'Use keeps climbing.',
    body: 'Any supplement use rose from 52.0% to 60.2% of U.S. adults (1999–2002 to 2021–23). Among vitamin/mineral users, taking two or more products rose from 48.5% to 56.9%.',
  },
  {
    title: 'Overlap is large but flat.',
    body: 'About four in ten users (40.5% in 2021–23) have the same ingredient in more than one product. That share shows no significant trend.',
  },
  {
    title: 'Product count matters.',
    body: 'In 2021–23, 11.2% of single-product users are above a UL for at least one of the five ingredients, against 45.9% of multi-product users with no shared ingredient and 47.6% with shared ingredients. Descriptive, not formally tested.',
  },
  {
    title: 'Ingredients differ.',
    body: 'Vitamin D went from almost none above its UL to 16.5%. Iron peaked in 2017–20, niacin fell by about half, and zinc roughly doubled in the last block.',
  },
];

export const DoseOfRealityOverview: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div>
        <span className="text-xs font-mono-code text-[#B8976C] uppercase tracking-wider block">
          The Study at a Glance
        </span>
        <h3 className="font-display text-2xl sm:text-3xl text-[#EDE8E1] pt-1">
          What the data say
        </h3>
      </div>

      {/* Four Finding Cards (2x2 on desktop, stacked on mobile) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {FINDINGS.map((finding) => (
          <div
            key={finding.title}
            className={`bg-[#141312] border border-[#262220] rounded-sm p-5 space-y-2 ${
              finding.title === 'Product count matters.' || finding.title === 'Ingredients differ.' ? 'md:col-span-2' : ''
            }`}
          >
            <h4 className="font-display text-lg text-[#EDE8E1] leading-snug">
              {finding.title}
            </h4>
            <p className="text-sm text-[#A8A096] font-sans leading-relaxed">
              {finding.body}
            </p>
            {finding.title === 'Product count matters.' && <DoseProductBars />}
          </div>
        ))}
      </div>

      {/* Methodological Note */}
      <p className="text-xs text-[#8E867E] font-sans leading-relaxed bg-[#141312] border border-[#262220] rounded-sm px-4 py-3">
        2021–23 data were collected by telephone interview, which limits comparability with earlier
        blocks. An independent 2026 JAMA Network Open study (Lam et al., DOI
        10.1001/jamanetworkopen.2026.19291) also estimates about 60% of U.S. adults used supplements
        in 2021–23.
      </p>

      {/* Native explorer */}
      <DoseExplorer />

      {/* Footer Line */}
      <p className="font-mono-code text-[11px] text-[#736B63] leading-relaxed pt-2 border-t border-[#262220]">
        Behaviour and trends, not health advice. Data: CDC/NCHS NHANES and NIH Office of Dietary
        Supplements UL tables, processed in BigQuery with dbt.
      </p>
    </div>
  );
};
