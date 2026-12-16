"use client";

import { MARQUEE_STACK } from "@/data/siteContent";

export default function TechMarquee() {
  const items = [...MARQUEE_STACK, ...MARQUEE_STACK];

  return (
    <div
      id="marquee"
      aria-label="Core corporate IT and engineering capabilities"
      className="relative overflow-hidden border-y border-slate-200 bg-[#f1f5f9] py-3.5 text-slate-700"
    >
      <div className="marquee-track relative z-20 font-mono-tech items-center gap-8 text-xs font-semibold tracking-[0.16em] uppercase">
        {items.map((tech, idx) => (
          <span key={`${tech}-${idx}`} className="inline-flex items-center gap-8 whitespace-nowrap">
            <span className="transition-colors hover:text-[#2563eb]">{tech}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#2563eb]/50" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}
