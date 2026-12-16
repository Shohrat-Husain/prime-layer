"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, CheckCircle2 } from "lucide-react";
import { SHOWCASE_SLIDES } from "@/data/siteContent";

export default function ShowcaseCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SHOWCASE_SLIDES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [paused]);

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + SHOWCASE_SLIDES.length) % SHOWCASE_SLIDES.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % SHOWCASE_SLIDES.length);
  };

  const current = SHOWCASE_SLIDES[activeIndex];

  return (
    <section
      id="showcase"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="scroll-mt-[76px] border-b border-slate-200 bg-[#f8fafc] py-16 text-[#0f172a] lg:py-20"
    >
      <div className="relative z-20 mx-auto w-[min(1200px,92%)]">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="font-mono-tech text-xs font-bold tracking-[0.16em] text-[#2563eb] uppercase">
              INDUSTRY IN ACTION
            </div>
            <h2 className="font-display mt-2 text-[clamp(1.75rem,4vw,2.6rem)] leading-[1.15] font-bold text-[#0f172a]">
              Real corporate expertise{" "}
              <span data-bot-target="carousel" className="text-[#2563eb]">
                across every layer.
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous slide"
              className="grid h-10 w-10 cursor-pointer place-items-center rounded-xl border border-slate-300 bg-white text-[#0f172a] shadow-xs transition hover:border-[#2563eb] hover:text-[#2563eb] active:scale-95"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next slide"
              className="grid h-10 w-10 cursor-pointer place-items-center rounded-xl border border-slate-300 bg-white text-[#0f172a] shadow-xs transition hover:border-[#2563eb] hover:text-[#2563eb] active:scale-95"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Carousel Card with Smooth 3s Slide Animation */}
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg shadow-slate-900/5">
          <div key={current.id} className="carousel-slide-anim grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr]">
            {/* Left: Industry / Human Photo Stage */}
            <div className="relative h-[260px] overflow-hidden bg-[#091428] sm:h-[340px] lg:h-[410px]">
              <img
                src={current.image}
                alt={current.alt}
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#091428]/75 via-transparent to-transparent"
              />
              <div className="absolute right-5 bottom-5 left-5 flex items-center justify-between gap-3">
                <span className="rounded-full bg-[#091428]/85 px-3.5 py-1.5 font-mono-tech text-xs font-bold text-[#38bdf8] backdrop-blur-md">
                  {current.metric}
                </span>
                <span className="rounded-full bg-white/90 px-3 py-1 font-mono-tech text-[0.7rem] font-bold text-[#091428]">
                  0{activeIndex + 1} / 0{SHOWCASE_SLIDES.length}
                </span>
              </div>
            </div>

            {/* Right: Slide Content */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10">
              <div>
                <div className="font-mono-tech text-xs font-bold tracking-[0.14em] text-[#2563eb] uppercase">
                  {current.tag}
                </div>
                <h3 className="font-display mt-3 mb-3 text-2xl leading-[1.2] font-bold text-[#0f172a] lg:text-[1.75rem]">
                  {current.title}
                </h3>
                <p className="mb-6 text-[0.96rem] leading-relaxed text-[#475569]">
                  {current.description}
                </p>

                <ul className="space-y-2.5">
                  {current.highlights.map((hl) => (
                    <li
                      key={hl}
                      className="flex items-center gap-2.5 text-sm font-semibold text-[#1e293b]"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2563eb]" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
                <div className="flex items-center gap-2" role="tablist" aria-label="Slide selector">
                  {SHOWCASE_SLIDES.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeIndex}
                      aria-label={`Show slide ${idx + 1}: ${s.title}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-2.5 cursor-pointer rounded-full transition-all ${
                        idx === activeIndex
                          ? "w-8 bg-[#2563eb]"
                          : "w-2.5 bg-slate-300 hover:bg-slate-400"
                      }`}
                    />
                  ))}
                </div>

                <Link
                  href="/contact"
                  className="text-sm font-bold text-[#2563eb] hover:underline"
                >
                  Request Consultation →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
