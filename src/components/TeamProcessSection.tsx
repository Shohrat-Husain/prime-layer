"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Building2, ChevronDown } from "lucide-react";
import {
  CORPORATE_EXPERIENCE,
  FAQ_ITEMS,
  METRICS_STRIP,
  PROCESS_STEPS,
} from "@/data/siteContent";

gsap.registerPlugin(ScrollTrigger);

export default function TeamProcessSection({
  showCorporateExperience = true,
}: {
  showCorporateExperience?: boolean;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".gs-step-card", {
        y: 22,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".gs-process-grid",
          start: "top 86%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapRef}>
      {/* Corporate Working Experience Showcase */}
      {showCorporateExperience && (
        <section
          id="corporate-experience"
          className="scroll-mt-[76px] border-t border-slate-200 bg-white py-20 text-[#0f172a] lg:py-24"
        >
          <div className="relative z-20 mx-auto w-[min(1200px,92%)]">
            <div className="mb-10 max-w-2xl">
              <div className="font-mono-tech text-xs font-bold tracking-[0.16em] text-[#2563eb] uppercase">
                CORPORATE TRACK RECORD
              </div>
              <h2 className="font-display mt-2.5 mb-3 text-[clamp(1.8rem,4vw,2.75rem)] leading-tight font-bold text-[#0f172a]">
                Experienced engineers actively working in{" "}
                <span data-bot-target="corp-exp" className="text-[#2563eb]">
                  corporate IT.
                </span>
              </h2>
              <p className="text-base text-[#475569]">
                Our team brings hands-on enterprise discipline—live SLA ticket governance, Microsoft
                365 tenant administration, onboarding, security patching, and full-stack automation.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
              {CORPORATE_EXPERIENCE.map((exp) => (
                <article
                  key={exp.role}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#f8fafc] p-6 shadow-sm transition hover:border-blue-300 hover:bg-white hover:shadow-md"
                >
                  <div>
                    <div className="mb-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-3 py-1 font-mono-tech text-[0.68rem] font-bold text-[#1d4ed8]">
                        <Building2 className="h-3.5 w-3.5" />
                        {exp.period}
                      </span>
                    </div>
                    <h3 className="mb-1 text-lg font-bold text-[#0f172a]">{exp.role}</h3>
                    <div className="mb-3 font-mono-tech text-xs font-semibold text-[#2563eb]">
                      {exp.environment}
                    </div>
                    <p className="mb-5 text-[0.94rem] leading-relaxed text-[#475569]">
                      {exp.impact}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5 border-t border-slate-200 pt-4">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-mono-tech text-[0.7rem] font-medium text-slate-700"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Why PrimeLayer + Metrics */}
      <section id="about" className="scroll-mt-[76px] bg-white py-18 text-white">
        <div className="relative z-20 mx-auto w-[min(1200px,92%)]">
          <div className="grid grid-cols-1 items-center gap-8 rounded-3xl bg-[#091428] p-8 lg:grid-cols-[1.15fr_0.85fr] lg:p-12">
            <div>
              <div className="font-mono-tech text-xs font-bold tracking-[0.16em] text-[#38bdf8] uppercase">
                WHY PRIMELAYER IT &amp; AI
              </div>
              <h2 className="font-display mt-2.5 mb-3 text-[clamp(1.6rem,3.6vw,2.4rem)] leading-tight font-bold text-white">
                Corporate-grade reliability without enterprise overhead.
              </h2>
              <p className="max-w-2xl text-base leading-relaxed text-slate-300">
                Because our engineers actively work inside real corporate IT environments, we bring
                structured SLAs, clear documentation, proactive security, and custom App/AI
                automation directly to your business.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3.5">
              {METRICS_STRIP.map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl border border-slate-700/80 bg-[#0d1c38] p-4"
                >
                  <div className="font-display text-2xl font-bold text-[#38bdf8] sm:text-3xl">
                    {m.value}
                  </div>
                  <div className="font-mono-tech mt-1 text-[0.7rem] text-slate-300">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How We Work + FAQ */}
      <section id="process" className="scroll-mt-[76px] border-t border-slate-200 bg-white py-20 text-[#0f172a] lg:py-24">
        <div className="relative z-20 mx-auto w-[min(1200px,92%)]">
          <div className="mx-auto mb-12 max-w-[700px] text-center">
            <div className="font-mono-tech text-xs font-bold tracking-[0.16em] text-[#2563eb] uppercase">
              HOW WE WORK
            </div>
            <h2 className="font-display mt-2.5 mb-3 text-[clamp(1.85rem,4vw,2.75rem)] leading-[1.12] font-bold tracking-tight text-[#0f172a]">
              Simple from first audit to resolution.
            </h2>
            <p className="text-base text-[#475569]">
              Clear communication, documented SOPs, and predictable turnaround times.
            </p>
          </div>

          <div className="gs-process-grid grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="gs-step-card rounded-2xl border border-slate-200 bg-[#f8fafc] p-6"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-100 font-mono-tech text-sm font-black text-[#2563eb]">
                    {item.step}
                  </span>
                  <span className="font-mono-tech text-xs text-slate-400">{item.tag}</span>
                </div>
                <h3 className="mb-2 text-lg font-bold text-[#0f172a]">{item.title}</h3>
                <p className="text-[0.94rem] leading-relaxed text-[#475569]">{item.description}</p>
              </div>
            ))}
          </div>

          {/* FAQ Accordion */}
          <div className="mx-auto mt-16 max-w-3xl">
            <div className="mb-7 text-center">
              <div className="font-mono-tech text-xs font-bold tracking-[0.16em] text-[#2563eb] uppercase">
                FAQ
              </div>
              <h3 className="font-display mt-2 text-2xl font-bold text-[#0f172a]">
                Frequently asked questions
              </h3>
            </div>

            <div className="space-y-3">
              {FAQ_ITEMS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-blue-300"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left font-bold text-[#0f172a]"
                    >
                      <span className="text-sm sm:text-base">{faq.q}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#2563eb] transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-slate-100 px-5 pt-3 pb-4 text-sm leading-relaxed text-[#475569]">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
