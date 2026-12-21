"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Activity,
  Clock,
  Mail,
  Monitor,
  Server,
  ShieldCheck,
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

  return (
    <section
      ref={sectionRef}
      id="services"
      className="scroll-mt-[76px] bg-white py-20 text-[#0f172a] lg:py-24"
    >
      <div className="relative z-20 mx-auto w-[min(1200px,92%)]">
        <div className="mb-10 max-w-2xl lg:mb-12">
          <div className="font-mono-tech text-xs font-bold tracking-[0.16em] text-[#2563eb] uppercase">
            WHAT WE DO
          </div>
          <h2 className="font-display mt-2.5 text-[clamp(1.85rem,4vw,2.75rem)] leading-[1.12] font-bold tracking-tight text-[#0f172a]">
            Reliable IT services{" "}
            <span data-bot-target="services" className="text-[#2563eb]">
              built for growing teams.
            </span>
          </h2>
          <p className="mt-3 text-base text-[#475569]">
            Flexible, corporate-grade IT support for teams that need systems, Microsoft 365, and
            office infrastructure to run smoothly every day.
          </p>
        </div>

        {/* Clean High-Contrast Service Grid */}
        <div className="gs-services-grid grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {IT_SERVICES.map((service) => {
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
        </div>
      </div>
    </section>
  );
}
