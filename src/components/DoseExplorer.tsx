import React, { useMemo, useState } from 'react';
import {
  DOSE_BLOCKS,
  DOSE_TREND,
  DOSE_INGREDIENTS,
  DOSE_GROUPS,
  DoseSeries,
} from '../data/doseData';

type TabId = 'trends' | 'ingredients' | 'groups';
type Metric = 'ex' | 'ov';
type GroupKey = 'sex' | 'age' | 'eth';

const TABS: { id: TabId; label: string }[] = [
  { id: 'trends', label: 'Trends' },
  { id: 'ingredients', label: 'By ingredient' },
  { id: 'groups', label: 'By group' },
];

const LESS_STABLE_N = 300;

/* ---------- small building blocks ---------- */

const Pill: React.FC<{
  active: boolean;
  onClick: () => void;
  color?: string;
  children: React.ReactNode;
}> = ({ active, onClick, color, children }) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={active}
    className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-sm border font-mono-code text-[11px] transition-colors ${
      active
        ? 'border-[#B8976C] bg-[#201D1A] text-[#EDE8E1]'
        : 'border-[#302B27] text-[#8E867E] hover:border-[#5A4F44] hover:text-[#C5BEB5]'
    }`}
  >
    {color && (
      <span
        className="inline-block w-2 h-2 rounded-full"
        style={{ background: color, opacity: active ? 1 : 0.4 }}
      />
    )}
    {children}
  </button>
);

const Segmented: React.FC<{
  options: { id: string; label: string }[];
  value: string;
  onChange: (id: string) => void;
}> = ({ options, value, onChange }) => (
  <div className="inline-flex border border-[#302B27] rounded-sm overflow-hidden">
    {options.map((o) => (
      <button
        key={o.id}
        type="button"
        onClick={() => onChange(o.id)}
        aria-pressed={value === o.id}
        className={`px-3 py-1.5 font-mono-code text-[11px] transition-colors ${
          value === o.id ? 'bg-[#201D1A] text-[#EDE8E1]' : 'text-[#8E867E] hover:text-[#C5BEB5]'
        }`}
      >
        {o.label}
      </button>
    ))}
  </div>
);

/* ---------- line chart ---------- */

const LineChart: React.FC<{ series: DoseSeries[]; unit?: string }> = ({ series, unit = '%' }) => {
  const [hover, setHover] = useState<number | null>(null);
  const W = 640;
  const H = 280;
  const pad = { l: 40, r: 16, t: 14, b: 30 };
  const innerW = W - pad.l - pad.r;
  const innerH = H - pad.t - pad.b;

  const maxVal = Math.max(1, ...series.flatMap((s) => s.values));
  const yMax = Math.max(20, Math.ceil(maxVal / 10) * 10);
  const x = (i: number) => pad.l + (i / (DOSE_BLOCKS.length - 1)) * innerW;
  const y = (v: number) => pad.t + innerH - (v / yMax) * innerH;
  const ticks = Array.from({ length: yMax / 10 + 1 }, (_, i) => i * 10);

  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * W;
    const idx = Math.round(((px - pad.l) / innerW) * (DOSE_BLOCKS.length - 1));
    setHover(Math.min(DOSE_BLOCKS.length - 1, Math.max(0, idx)));
  };

  const idx = hover ?? DOSE_BLOCKS.length - 1;

  return (
    <div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto touch-pan-y"
        role="img"
        aria-label="Line chart across ten NHANES survey blocks"
        onPointerMove={onMove}
        onPointerLeave={() => setHover(null)}
      >
        {ticks.map((t) => (
          <g key={t}>
            <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} stroke="#262220" strokeWidth={1} />
            <text x={pad.l - 8} y={y(t) + 3} textAnchor="end" fontSize={10} fill="#7E776F" className="font-mono-code">
              {t}
            </text>
          </g>
        ))}
        {DOSE_BLOCKS.map((b, i) => (
          <text
            key={b}
            x={x(i)}
            y={H - 10}
            textAnchor="middle"
            fontSize={9.5}
            fill={i === idx ? '#EDE8E1' : '#7E776F'}
            className="font-mono-code"
          >
            {b}
          </text>
        ))}
        {hover !== null && (
          <line x1={x(idx)} x2={x(idx)} y1={pad.t} y2={pad.t + innerH} stroke="#5A4F44" strokeDasharray="3 3" />
        )}
        {series.map((s) => (
          <g key={s.id}>
            <polyline
              fill="none"
              stroke={s.color}
              strokeWidth={2}
              strokeLinejoin="round"
              strokeLinecap="round"
              points={s.values.map((v, i) => `${x(i)},${y(v)}`).join(' ')}
            />
            <circle cx={x(idx)} cy={y(s.values[idx])} r={3.5} fill={s.color} stroke="#121110" strokeWidth={1.5} />
          </g>
        ))}
      </svg>

      <div className="mt-3 border-t border-[#262220] pt-3">
        <div className="font-mono-code text-[10px] uppercase tracking-wider text-[#8E867E] pb-2">
          {DOSE_BLOCKS[idx]}
          {hover === null ? ' (latest block, hover or touch the chart for others)' : ''}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1">
          {series.map((s) => (
            <div key={s.id} className="flex items-center justify-between gap-3 text-xs">
              <span className="flex items-center gap-2 text-[#A8A096] min-w-0">
                <span className="inline-block w-2 h-2 rounded-full shrink-0" style={{ background: s.color }} />
                <span className="truncate">{s.label}</span>
              </span>
              <span className="font-display text-sm text-[#EDE8E1]">
                {s.values[idx].toFixed(1)}
                {unit}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ---------- panels ---------- */

const TrendsPanel: React.FC = () => {
  const [on, setOn] = useState<string[]>(['any', 'exc']);
  const toggle = (id: string) =>
    setOn((cur) => (cur.includes(id) ? (cur.length > 1 ? cur.filter((c) => c !== id) : cur) : [...cur, id]));
  const series = DOSE_TREND.filter((s) => on.includes(s.id));
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {DOSE_TREND.map((s) => (
          <Pill key={s.id} active={on.includes(s.id)} color={s.color} onClick={() => toggle(s.id)}>
            {s.label}
          </Pill>
        ))}
      </div>
      <LineChart series={series} />
      <p className="text-xs text-[#8E867E] leading-relaxed">
        Survey-weighted shares per NHANES block. Blocks differ in length (1999–2002 spans four years, 2017–20 about
        three), so the x-axis is categorical. 2021–23 was collected by telephone interview.
      </p>
    </div>
  );
};

const IngredientsPanel: React.FC = () => {
  const [on, setOn] = useState<string[]>(['Vitamin D', 'Niacin']);
  const [metric, setMetric] = useState<Metric>('ex');
  const toggle = (id: string) =>
    setOn((cur) => (cur.includes(id) ? (cur.length > 1 ? cur.filter((c) => c !== id) : cur) : [...cur, id]));
  const series: DoseSeries[] = useMemo(
    () =>
      DOSE_INGREDIENTS.filter((i) => on.includes(i.id)).map((i) => ({
        id: i.id,
        label: i.id,
        color: i.color,
        values: metric === 'ex' ? i.ex : i.ov,
      })),
    [on, metric]
  );
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <Segmented
          value={metric}
          onChange={(m) => setMetric(m as Metric)}
          options={[
            { id: 'ex', label: 'Above the UL' },
            { id: 'ov', label: 'Shared across products' },
          ]}
        />
        <div className="flex flex-wrap gap-2">
          {DOSE_INGREDIENTS.map((i) => (
            <Pill key={i.id} active={on.includes(i.id)} color={i.color} onClick={() => toggle(i.id)}>
              {i.id}
            </Pill>
          ))}
        </div>
      </div>
      <LineChart series={series} />
      <p className="text-xs text-[#8E867E] leading-relaxed">
        {metric === 'ex'
          ? '% of vitamin/mineral users whose summed daily label dose of that ingredient is above the age-specific UL.'
          : '% of vitamin/mineral users who take that ingredient in two or more products.'}{' '}
        Five ingredients are shown: used by at least 30% of users in every block and above a UL for more than 5% of
        users in at least one block.
      </p>
    </div>
  );
};

const GroupsPanel: React.FC = () => {
  const [dim, setDim] = useState<GroupKey>('sex');
  const [metric, setMetric] = useState<Metric>('ex');
  const [block, setBlock] = useState<number>(DOSE_BLOCKS.length - 1);
  const groups = DOSE_GROUPS[dim].groups;
  const vals = groups.map((g) => (metric === 'ex' ? g.ex[block] : g.ov[block]));
  const max = Math.max(60, Math.ceil(Math.max(...vals) / 10) * 10);
  const barColor = metric === 'ex' ? '#C8442C' : '#7A8A94';
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <Segmented
          value={dim}
          onChange={(d) => setDim(d as GroupKey)}
          options={(Object.keys(DOSE_GROUPS) as GroupKey[]).map((k) => ({ id: k, label: DOSE_GROUPS[k].label }))}
        />
        <Segmented
          value={metric}
          onChange={(m) => setMetric(m as Metric)}
          options={[
            { id: 'ex', label: 'Above a UL' },
            { id: 'ov', label: 'Shared ingredient' },
          ]}
        />
        <label className="inline-flex items-center gap-2 font-mono-code text-[11px] text-[#8E867E]">
          Block
          <select
            value={block}
            onChange={(e) => setBlock(Number(e.target.value))}
            className="bg-[#141312] border border-[#302B27] rounded-sm text-[#EDE8E1] px-2 py-1.5 font-mono-code text-[11px] focus:outline-none focus:border-[#B8976C]"
          >
            {DOSE_BLOCKS.map((b, i) => (
              <option key={b} value={i}>
                {b}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="space-y-2.5" role="list">
        {groups.map((g, i) => {
          const v = vals[i];
          const n = g.n[block];
          const lessStable = n < LESS_STABLE_N;
          return (
            <div key={g.id} role="listitem" className="grid grid-cols-[110px_1fr_64px] sm:grid-cols-[170px_1fr_80px] items-center gap-3">
              <span className="text-xs text-[#C5BEB5] leading-tight">{g.id}</span>
              <div className="h-3 bg-[#1A1816] rounded-[2px] overflow-hidden">
                <div
                  className="h-full rounded-[2px] transition-all duration-500 ease-out"
                  style={{ width: `${(v / max) * 100}%`, background: barColor, opacity: lessStable ? 0.4 : 0.95 }}
                />
              </div>
              <span className="text-right">
                <span className="font-display text-sm text-[#EDE8E1]">{v.toFixed(1)}%</span>
                <span className="block font-mono-code text-[9px] text-[#6F6860]">
                  n = {n.toLocaleString('en-US')}
                  {lessStable ? ' ▲' : ''}
                </span>
              </span>
            </div>
          );
        })}
      </div>

      <p className="text-xs text-[#8E867E] leading-relaxed">
        Weighted % of vitamin/mineral users in {DOSE_BLOCKS[block]}.{' '}
        {metric === 'ex'
          ? 'Above a UL for at least one of the five ingredients.'
          : 'Same ingredient (any vitamin or mineral) in two or more products.'}{' '}
        ▲ marks groups under {LESS_STABLE_N} users (paler bars), which are less stable.
        {dim === 'eth' && ' Differences between ethnic groups are small and should not be over-read.'}
      </p>
    </div>
  );
};

/* ---------- main ---------- */

export const DoseExplorer: React.FC = () => {
  const [tab, setTab] = useState<TabId>('trends');
  return (
    <section className="space-y-4" aria-label="Explore the Dose of Reality data">
      <div>
        <span className="text-xs font-mono-code text-[#B8976C] uppercase tracking-wider block">
          Explore it yourself
        </span>
        <h3 className="font-display text-2xl sm:text-3xl text-[#EDE8E1] pt-1">Trends, ingredients, groups</h3>
      </div>

      <div className="bg-[#141312] border border-[#262220] rounded-sm">
        <div className="flex border-b border-[#262220] overflow-x-auto" role="tablist">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`px-4 py-3 font-mono-code text-[11px] uppercase tracking-wider whitespace-nowrap border-b-2 transition-colors ${
                tab === t.id
                  ? 'border-[#C8442C] text-[#EDE8E1]'
                  : 'border-transparent text-[#8E867E] hover:text-[#C5BEB5]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="p-4 sm:p-6">
          {tab === 'trends' && <TrendsPanel />}
          {tab === 'ingredients' && <IngredientsPanel />}
          {tab === 'groups' && <GroupsPanel />}
        </div>
      </div>
    </section>
  );
};
