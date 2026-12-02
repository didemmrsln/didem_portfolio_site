import React from 'react';
import { DOSE_PRODUCT_SPLIT } from '../data/doseData';

// Share above a UL, 2021–23, by number of products (vitamin/mineral users).
export const DoseProductBars: React.FC = () => {
  const max = 60;
  return (
    <div className="pt-3 space-y-2">
      <div className="font-mono-code text-[10px] tracking-[0.12em] uppercase text-[#B8976C]">
        Above a UL, by number of products · 2021–23
      </div>
      <div className="space-y-2">
        {DOSE_PRODUCT_SPLIT.map((d, i) => (
          <div key={d.label} className="space-y-1">
            <div className="flex items-baseline justify-between font-mono-code text-[10px] text-[#A8A096]">
              <span>{d.label}</span>
              <span className="text-[#EDE8E1] text-xs">{d.value.toFixed(1)}%</span>
            </div>
            <div className="h-2 bg-[#1C1A18] rounded-[1px]">
              <div className="h-full rounded-[1px]" style={{ width: `${(d.value / max) * 100}%`, background: i === 0 ? '#B8976C' : '#C8442C' }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
