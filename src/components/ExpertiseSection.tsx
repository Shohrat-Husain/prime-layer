"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle2, Code2, Cpu, Layers } from "lucide-react";
import { FULLSTACK_AI_EXPERTISE, type ExpertiseCategory } from "@/data/siteContent";

gsap.registerPlugin(ScrollTrigger);

type FilterTab = "all" | ExpertiseCategory;

export default function ExpertiseSection() {
  const [activeFilter, setActiveFilter] = useState<FilterTab>("all");
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".gs-exp-card", {
        y: 26,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".gs-exp-grid",
          start: "top 86%",
          toggleActions: "play none none reverse",
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const filteredItems =
    activeFilter === "all"
      ? FULLSTACK_AI_EXPERTISE
      : FULLSTACK_AI_EXPERTISE.filter((item) => item.category === activeFilter);

  return (
    <section
      ref={sectionRef}
      id="expertise"
      className="scroll-mt-[76px] bg-[#091428] py-18 text-white lg:py-22"
    >
      <div className="relative z-20 mx-auto w-[min(1200px,92%)]">
        <div className="mx-auto mb-8 max-w-[720px] text-center">
          <div className="font-mono-tech text-xs font-bold tracking-[0.16em] text-[#38bdf8] uppercase">
            FULL-STACK, APPS &amp; AI ENGINEERING
          </div>
          <h2 className="font-display mt-2.5 mb-3 text-[clamp(1.85rem,4vw,2.75rem)] leading-[1.15] font-bold tracking-tight text-white">
            Modern Apps &amp;{" "}
            <span data-bot-target="expertise" className="text-[#38bdf8]">
              AI systems
            </span>{" "}
            when you need to build.
          </h2>
          <p className="text-base text-slate-300">
            Beyond daily IT support, our engineering team builds clean Frontend Web &amp; Mobile
            Apps, scalable Backend APIs, and practical AI automation.
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          className="mb-8 flex flex-wrap justify-center gap-2"
          role="tablist"
          aria-label="Filter Full-Stack and AI capabilities"
        >
          {(
            [
              { id: "all", label: "All Capabilities" },
              { id: "frontend", label: "Apps & Frontend" },
              { id: "backend-ai", label: "Backend & AI" },
            ] as const
          ).map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(tab.id)}
                className={`cursor-pointer rounded-xl px-5 py-2.5 text-xs font-bold transition ${
                  isActive
                    ? "bg-[#2563eb] text-white shadow-md shadow-blue-600/30"
                    : "border border-slate-700 bg-white/5 text-slate-300 hover:border-slate-500 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Balanced Compact Layout — Zero Empty Space */}
        <div className="gs-exp-grid grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[0.82fr_1.18fr]">
          {/* Left Architecture Card with Corporate Photo + Tight Stack Summary */}
          <div className="gs-exp-card flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-700/80 bg-[#0d1c38]">
            <div>
              <div className="relative h-44 w-full overflow-hidden">
                <img
                  src="/images/strategy-meeting.jpg"
                  alt="Engineering team reviewing full-stack architecture in corporate office"
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0d1c38] via-[#0d1c38]/40 to-transparent"
                />
                <span className="absolute bottom-3 left-6 rounded-full border border-sky-400/35 bg-[#091428]/85 px-3 py-1 font-mono-tech text-[0.68rem] font-bold text-[#38bdf8] backdrop-blur-sm">
                  END-TO-END STACK
                </span>
              </div>

              <div className="p-6">
                <h3 className="font-display mb-2 text-xl font-bold text-white">
                  Unified Engineering: Apps → Cloud → AI
                </h3>
                <p className="mb-5 text-sm leading-relaxed text-slate-300">
                  Every application integrates cleanly with corporate Microsoft 365, SSO,
                  databases, and customer channels.
                </p>

                <div className="space-y-3.5">
                  <div className="flex items-start gap-3">
                    <Layers className="mt-0.5 h-5 w-5 shrink-0 text-[#38bdf8]" />
                    <div>
                      <div className="text-sm font-bold text-white">Frontend &amp; Mobile Apps</div>
                      <div className="text-xs text-slate-300">
                        Next.js, React Native (iOS &amp; Android), TypeScript
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Code2 className="mt-0.5 h-5 w-5 shrink-0 text-[#60a5fa]" />
                    <div>
                      <div className="text-sm font-bold text-white">Scalable Backends</div>
                      <div className="text-xs text-slate-300">
                        Node.js, Python, FastAPI, PostgreSQL &amp; Cloud
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Cpu className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                    <div>
                      <div className="text-sm font-bold text-white">Practical AI Integration</div>
                      <div className="text-xs text-slate-300">
                        RAG search, WhatsApp/Email bots &amp; IT automation
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 border-t border-white/10 bg-[#091428]/45 px-6 py-4">
              <div>
                <div className="text-base font-bold text-white">99.9%</div>
                <div className="text-[0.7rem] text-slate-400">Cloud Uptime</div>
              </div>
              <div>
                <div className="text-base font-bold text-[#38bdf8]">Clean</div>
                <div className="text-[0.7rem] text-slate-400">TypeScript</div>
              </div>
              <div>
                <div className="text-base font-bold text-emerald-400">24/7</div>
                <div className="text-[0.7rem] text-slate-400">AI Workflows</div>
              </div>
            </div>
          </div>

          {/* Right 2x2 Grid — Matches Left Card Height Cleanly */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {filteredItems.map((item) => (
              <article
                key={item.id}
                className="gs-exp-card flex flex-col justify-between rounded-2xl border border-slate-700/80 bg-[#0d1c38] p-6 transition duration-300 hover:-translate-y-1 hover:border-sky-400/60 hover:shadow-xl hover:shadow-sky-950/30"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <span
                      className={`rounded-full px-3 py-1 font-mono-tech text-[0.66rem] font-bold tracking-wider ${
                        item.category === "frontend"
                          ? "bg-sky-400/15 text-[#38bdf8]"
                          : "bg-blue-500/20 text-[#93c5fd]"
                      }`}
                    >
                      {item.badge}
                    </span>
                    <CheckCircle2 className="h-4 w-4 text-slate-500" />
                  </div>

                  <h3 data-bot-target={`exp-${item.id}`} className="mb-2 text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mb-4 text-sm leading-relaxed text-slate-300">{item.description}</p>
                </div>

                <div className="flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-slate-700 bg-[#091428] px-2.5 py-1 font-mono-tech text-xs text-slate-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
