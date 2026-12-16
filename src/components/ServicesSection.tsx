"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Activity,
  Clock,
  Mail,
  Monitor,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { IT_SERVICES, type ServiceItem } from "@/data/siteContent";

gsap.registerPlugin(ScrollTrigger);

const ICON_MAP: Record<ServiceItem["icon"], React.ComponentType<{ className?: string }>> = {
  monitor: Monitor,
  mail: Mail,
  server: Server,
  clock: Clock,
  shield: ShieldCheck,
  activity: Activity,
};

export default function ServicesSection({ showDetails = false }: { showDetails?: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeTab, setActiveTab] = useState<"all" | "it" | "apps">("all");

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".gs-service-card", {
        y: 22,
        opacity: 0,
        duration: 0.55,
        stagger: 0.06,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".gs-services-grid",
          start: "top 86%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const showIt = activeTab === "all" || activeTab === "it";
  const showApps = activeTab === "all" || activeTab === "apps";

  return (
    <section
      ref={sectionRef}
      id="services"
      className="scroll-mt-[76px] bg-white py-20 text-[#0f172a] lg:py-24"
    >
      <div className="relative z-20 mx-auto w-[min(1200px,92%)]">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:mb-12 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="font-mono-tech text-xs font-bold tracking-[0.16em] text-[#2563eb] uppercase">
              WHAT WE DO
            </div>
            <h2 className="font-display mt-2.5 text-[clamp(1.85rem,4vw,2.75rem)] leading-[1.12] font-bold tracking-tight text-[#0f172a]">
              Reliable IT services—
              <span data-bot-target="services" className="text-[#2563eb]">
                plus Apps &amp; AI.
              </span>
            </h2>
            <p className="mt-3 text-base text-[#475569]">
              Flexible, corporate-grade IT support for teams that need systems to run smoothly,
              combined with custom Mobile Apps, Web platforms, and AI automation.
            </p>
          </div>

          <div
            className="inline-flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-slate-100 p-1.5"
            role="tablist"
            aria-label="Filter IT services and apps"
          >
            {(
              [
                { id: "all", label: "All Services" },
                { id: "it", label: "Corporate IT" },
                { id: "apps", label: "Apps & AI" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`cursor-pointer rounded-lg px-4 py-2 text-xs font-bold transition ${
                  activeTab === tab.id
                    ? "bg-[#091428] text-white shadow-sm"
                    : "text-slate-600 hover:text-[#0f172a]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Clean High-Contrast Service Grid */}
        <div className="gs-services-grid grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {showIt &&
            IT_SERVICES.map((service) => {
              const Icon = ICON_MAP[service.icon];
              return (
                <article
                  key={service.id}
                  className="gs-service-card group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-950/5"
                >
                  <div>
                    <div className="mb-5 flex items-center justify-between">
                      <div className="grid h-12 w-12 place-items-center rounded-xl bg-blue-50 text-[#2563eb] transition group-hover:bg-[#2563eb] group-hover:text-white">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="font-mono-tech text-xs font-semibold text-slate-400">
                        {service.index}
                      </span>
                    </div>
                    <h3 data-bot-target={`service-${service.id}`} className="mb-2 text-lg font-bold text-[#0f172a]">
                      {service.title}
                    </h3>
                    <p className="text-[0.95rem] leading-relaxed text-[#475569]">
                      {service.description}
                    </p>
                  </div>

                  {showDetails && (
                    <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4 text-xs font-medium text-[#334155]">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <span className="font-bold text-[#2563eb]">✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              );
            })}

          {/* Mobile & Web Apps Card */}
          {showApps && (
            <article className="gs-service-card flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#f8fafc] p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg md:col-span-2">
              <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-[1.2fr_0.8fr]">
                <div>
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-100 px-3 py-1 font-mono-tech text-[0.7rem] font-bold text-[#1d4ed8]">
                    <Smartphone className="h-3.5 w-3.5" />
                    MOBILE &amp; WEB APPS
                  </div>
                  <h3 className="font-display mb-2 text-xl font-bold text-[#0f172a]">
                    Custom iOS, Android &amp; Corporate Web Apps
                  </h3>
                  <p className="mb-4 text-[0.95rem] leading-relaxed text-[#475569]">
                    Employee portals, customer-facing iOS &amp; Android React Native apps, and fast
                    Next.js web applications built with corporate SSO, clean UI, and API integration.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {["React Native", "iOS & Android", "Next.js", "REST / SSO"].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-mono-tech text-xs font-medium text-slate-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                  <div className="mb-2.5 flex items-center justify-between font-mono-tech text-[0.68rem]">
                    <span className="font-bold text-[#2563eb]">APP DELIVERY</span>
                    <span className="rounded-full bg-emerald-100 px-2 py-0.5 font-bold text-emerald-700">
                      PRODUCTION
                    </span>
                  </div>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between rounded-lg bg-slate-50 px-3 py-2 font-medium text-slate-700">
                      <span>iOS &amp; Android Builds</span>
                      <span className="font-bold text-[#2563eb]">React Native</span>
                    </div>
                    <div className="flex justify-between rounded-lg bg-slate-50 px-3 py-2 font-medium text-slate-700">
                      <span>Web Portals &amp; Dashboards</span>
                      <span className="font-bold text-[#0f172a]">Next.js</span>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          )}

          {/* AI Helpdesk & Automation Card */}
          {showApps && (
            <article className="gs-service-card flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#f8fafc] p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg">
              <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-sky-100 px-3 py-1 font-mono-tech text-[0.7rem] font-bold text-[#0369a1]">
                  <Sparkles className="h-3.5 w-3.5" />
                  AI &amp; AUTOMATION
                </div>
                <h3 className="mb-2 text-lg font-bold text-[#0f172a]">
                  WhatsApp, Email &amp; AI Assistants
                </h3>
                <p className="mb-4 text-[0.95rem] leading-relaxed text-[#475569]">
                  Automate IT ticket triage, internal SOP search (RAG), and customer WhatsApp/Email
                  responses with secure LLM workflows.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-3 font-mono-tech text-xs text-slate-700">
                <div className="font-semibold text-[#2563eb]">✓ Automated IT Ticket Triage</div>
                <div className="mt-1 text-slate-500">✓ WhatsApp &amp; M365 Workflow Sync</div>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
