"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AMC_PLANS, buildWhatsAppUrl } from "@/data/siteContent";
import WhatsAppIcon from "./WhatsAppIcon";

gsap.registerPlugin(ScrollTrigger);

interface PricingSectionProps {
  onSelectService?: (service: string) => void;
}

export default function PricingSection({ onSelectService }: PricingSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const router = useRouter();

  const handlePlanClick = (e: MouseEvent<HTMLAnchorElement>, serviceOption: string) => {
    if (onSelectService) {
      onSelectService(serviceOption);
      return;
    }
    e.preventDefault();
    router.push(`/contact?service=${encodeURIComponent(serviceOption)}`);
  };

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".gs-price-card", {
        y: 22,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".gs-price-grid",
          start: "top 86%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const aiQuoteWaUrl = buildWhatsAppUrl(
    "Hi PrimeLayer IT & AI, I want a quote for Mobile/Web Apps or Full-Stack AI development."
  );

  return (
    <section
      ref={sectionRef}
      id="pricing"
      className="scroll-mt-[76px] bg-[#f8fafc] py-20 text-[#0f172a] lg:py-24"
    >
      <div className="relative z-20 mx-auto w-[min(1200px,92%)]">
        <div className="mx-auto mb-12 max-w-[700px] text-center">
          <div className="font-mono-tech text-xs font-bold tracking-[0.16em] text-[#2563eb] uppercase">
            AMC &amp; ENGINEERING PLANS
          </div>
          <h2 className="font-display mt-2.5 mb-3 text-[clamp(1.85rem,4vw,2.75rem)] leading-[1.12] font-bold tracking-tight text-[#0f172a]">
            Simple,{" "}
            <span data-bot-target="pricing" className="text-[#2563eb]">
              transparent pricing.
            </span>
          </h2>
          <p className="text-base text-[#475569]">
            Choose a monthly IT AMC plan that fits your team size, or partner with us for Mobile &amp;
            Web Apps and AI engineering.
          </p>
        </div>

        <div className="gs-price-grid grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {AMC_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`gs-price-card flex flex-col rounded-2xl border bg-white p-7 text-center transition ${
                plan.featured
                  ? "border-[#2563eb] shadow-xl shadow-blue-950/10 ring-1 ring-[#2563eb]"
                  : "border-slate-200 shadow-sm hover:border-blue-300 hover:shadow-lg"
              }`}
            >
              {plan.badge && (
                <div className="mx-auto mb-3 inline-block rounded-full bg-[#2563eb] px-3 py-1 font-mono-tech text-[0.7rem] font-bold tracking-wider text-white">
                  {plan.badge}
                </div>
              )}

              <h3 data-bot-target={`plan-${plan.id}`} className="mb-2 text-xl font-bold text-[#0f172a]">
                {plan.name}
              </h3>
              <div className="font-display mb-6 text-4xl font-bold text-[#091428]">
                {plan.price}
                <span className="text-sm font-normal text-[#475569]">{plan.period}</span>
              </div>

              <ul className="mb-7 flex-1 space-y-3 text-left text-[0.95rem] text-[#334155]">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <span className="font-black text-[#16a34a]" aria-hidden="true">
                      ✓
                    </span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                onClick={(e) => handlePlanClick(e, plan.serviceOption)}
                className={`inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-bold transition ${
                  plan.featured
                    ? "bg-[#2563eb] text-white shadow-md shadow-blue-600/25 hover:bg-[#1d4ed8]"
                    : "border border-slate-300 bg-white text-[#0f172a] hover:border-[#2563eb] hover:bg-blue-50"
                }`}
              >
                Get Started →
              </a>
            </div>
          ))}
        </div>

        {/* Custom Apps, Full-Stack & AI Studio Banner */}
        <div className="mt-8 grid grid-cols-1 items-center gap-6 rounded-3xl bg-[#091428] p-7 text-white lg:grid-cols-[1fr_auto] lg:p-10">
          <div>
            <div className="font-mono-tech text-xs font-bold tracking-[0.16em] text-[#38bdf8] uppercase">
              APPS, FULL-STACK &amp; AI STUDIO
            </div>
            <h3 className="font-display mt-2 mb-2 text-2xl font-bold text-white">
              Need a Mobile App, Corporate Web Portal, or AI Chatbot?
            </h3>
            <p className="max-w-2xl text-sm leading-relaxed text-slate-300">
              Fixed-scope project sprints or monthly engineering retainers for iOS/Android Apps,
              Next.js platforms, FastAPI/Node backends, and RAG automation.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="#contact"
              onClick={(e) =>
                handlePlanClick(e, "Mobile & Web App Development (iOS / Android / Next.js)")
              }
              className="inline-flex items-center justify-center rounded-xl bg-[#2563eb] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#1d4ed8]"
            >
              Request Quote →
            </a>
            <a
              href={aiQuoteWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25d366] px-5 py-3.5 text-sm font-bold text-[#052e16] transition hover:bg-[#20ba5a]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp Quote
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
