import React from 'react';
import { DOSE_BLOCKS, DOSE_TREND } from '../data/doseData';

interface DoseTrendChartProps {
  variant?: 'card' | 'modal';
}

// Two real series from the study, drawn as a plain responsive SVG.
// Different denominators on purpose, and labelled as such.
export const DoseTrendChart: React.FC<DoseTrendChartProps> = ({ variant = 'card' }) => {
  const any = DOSE_TREND.find((s) => s.id === 'any')!;
  const exc = DOSE_TREND.find((s) => s.id === 'exc')!;
  const series = [
    { s: any, color: '#EDE8E1', name: 'Any supplement use', sub: 'all U.S. adults' },
    { s: exc, color: '#C8442C', name: 'Above a UL for at least one of five', sub: 'vitamin/mineral users' },
  ];

  const W = 600;
  const H = variant === 'modal' ? 250 : 190;
  const padL = 34, padR = 44, padT = 14, padB = 26;
  const yMax = 70;
  const n = DOSE_BLOCKS.length;
  const x = (i: number) => padL + (i * (W - padL - padR)) / (n - 1);
  const y = (v: number) => padT + (1 - v / yMax) * (H - padT - padB);
  const ticks = [0, 20, 40, 60];

  return (
    <div
      className={`w-full bg-[#121110] px-5 pt-4 pb-3 flex flex-col ${
        variant === 'modal' ? 'min-h-[300px]' : 'h-full min-h-[190px] md:min-h-[260px]'
      }`}
    >
      <div className="flex items-baseline justify-between gap-3">
        <span className="font-mono-code text-[10px] tracking-[0.14em] uppercase text-[#B8976C]">
          U.S. adults, 1999–2023
        </span>
        <span className="font-mono-code text-[10px] text-[#8E867E]">% per survey block</span>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full flex-1 mt-2" role="img"
        aria-label="Any supplement use rose from 52.0 to 60.2 percent of adults; share of vitamin and mineral users above a UL for at least one of five ingredients rose from 26.6 to 31.7 percent.">
        {ticks.map((t) => (
          <g key={t}>
            <line x1={padL} x2={W - padR} y1={y(t)} y2={y(t)} stroke="#2B2724" strokeWidth={1} />
            <text x={padL - 6} y={y(t) + 3} textAnchor="end" fontSize={10} fill="#736B63">{t}</text>
          </g>
        ))}
        {[0, n - 1].map((i) => (
          <text key={i} x={x(i)} y={H - 8} textAnchor={i === 0 ? 'start' : 'end'} fontSize={10} fill="#8E867E">
            {DOSE_BLOCKS[i]}
          </text>
        ))}
        {series.map(({ s, color }) => {
          const pts = s.values.map((v, i) => `${x(i)},${y(v)}`).join(' ');
          const last = s.values.length - 1;
          return (
            <g key={s.id}>
              <polyline points={pts} fill="none" stroke={color} strokeWidth={2.25} strokeLinejoin="round" strokeLinecap="round" />
              <circle cx={x(0)} cy={y(s.values[0])} r={3} fill={color} />
              <circle cx={x(last)} cy={y(s.values[last])} r={3.5} fill={color} />
              <text x={x(0)} y={y(s.values[0]) - 8} fontSize={11} fill={color} textAnchor="start">{s.values[0].toFixed(1)}</text>
              <text x={x(last) + 7} y={y(s.values[last]) + 4} fontSize={12} fontWeight={600} fill={color}>{s.values[last].toFixed(1)}</text>
            </g>
          );
        })}
      </svg>

      <div className="flex flex-col sm:flex-row sm:flex-wrap gap-x-6 gap-y-1 pt-2">
        {series.map(({ color, name, sub }) => (
          <div key={name} className="flex items-center gap-2 font-mono-code text-[10px] text-[#A8A096]">
            <span className="inline-block w-3 h-[2px]" style={{ background: color }} />
            <span>{name}</span>
            <span className="text-[#6F6860]">({sub})</span>
          </div>
        ))}
      </div>
    </div>
  );
};
