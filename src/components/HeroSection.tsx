"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  Monitor,
  Server,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { buildWhatsAppUrl } from "@/data/siteContent";
import WhatsAppIcon from "./WhatsAppIcon";

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".gs-hero-stagger", {
        y: 20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      gsap.from(".gs-hero-panel", {
        y: 22,
        opacity: 0,
        duration: 0.75,
        delay: 0.15,
        ease: "power3.out",
        clearProps: "opacity",
      });

      gsap.to(".gs-hero-panel", {
        y: -7,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        delay: 0.9,
        ease: "sine.inOut",
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const whatsappHref = buildWhatsAppUrl(
    "Hi PrimeLayer IT & AI, I need Corporate IT Support, Microsoft 365, or Apps/AI services."
  );

  return (
    <header
      ref={heroRef}
      id="home"
      className="relative flex flex-col overflow-hidden bg-[#091428] pt-24 pb-16 text-white lg:pt-28 lg:pb-24"
    >
      {/* Subtle Corporate Industry Office Background Photo + Clearly Visible Animated Grid, Orbs & Light Sweep */}
      <img
        src="/images/corporate-office.jpg"
        alt=""
        aria-hidden="true"
        className="hero-photo-pan pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#091428] via-[#091428]/88 to-[#0b1f42]/82"
      />
      <div
        aria-hidden="true"
        className="bg-grid-navy pointer-events-none absolute inset-0 opacity-90"
      />
      <div
        aria-hidden="true"
        className="hero-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#38bdf8]/12 to-transparent"
      />
      <div
        aria-hidden="true"
        className="hero-orb-a pointer-events-none absolute -top-16 right-1/4 h-[380px] w-[380px] rounded-full bg-[#2563eb]/35 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="hero-orb-b pointer-events-none absolute bottom-0 left-[10%] h-[340px] w-[340px] rounded-full bg-[#0ea5e9]/30 blur-[110px]"
      />

      <div className="relative z-20 mx-auto grid w-[min(1200px,92%)] grid-cols-1 items-center gap-10 py-6 lg:grid-cols-[1.08fr_0.92fr] lg:py-10">
        {/* Left Copy */}
        <div>
          <div className="gs-hero-stagger inline-flex items-center gap-2 rounded-full border border-sky-400/35 bg-sky-400/10 px-3.5 py-1.5 font-mono-tech text-xs font-semibold tracking-wider text-[#38bdf8] uppercase">
            <span className="h-2 w-2 rounded-full bg-[#38bdf8]" />
            CORPORATE IT SUPPORT · MICROSOFT 365 · APPS &amp; AI
          </div>

          <h1 className="gs-hero-stagger font-display mt-5 mb-5 text-[clamp(2.15rem,5vw,3.95rem)] leading-[1.15] font-bold tracking-tight text-white">
            <span data-bot-target="hero-1">Technology that works.</span>{" "}
            <span
              data-bot-target="hero-2"
              className="inline-block bg-gradient-to-r from-[#60a5fa] to-[#38bdf8] bg-clip-text py-0.5 text-transparent"
            >
              IT Support you can trust.
            </span>
          </h1>

          <p className="gs-hero-stagger mb-8 max-w-[590px] text-base leading-relaxed text-slate-200 lg:text-[1.08rem]">
            Backed by{" "}
            <strong className="font-semibold text-white">
              5+ years of active corporate IT experience
            </strong>
            , we keep growing teams productive—handling remote helpdesk, Microsoft 365, employee
            onboarding, and infrastructure, plus Mobile &amp; Web Apps and AI automation.
          </p>

          <div className="gs-hero-stagger flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563eb] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/30 transition hover:-translate-y-0.5 hover:bg-[#1d4ed8]"
            >
              Get a Free IT Audit
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25d366] px-6 py-3.5 text-sm font-bold text-[#052e16] shadow-lg shadow-emerald-600/20 transition hover:-translate-y-0.5 hover:bg-[#20ba5a]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp Connect
            </a>

            <Link
              href="/services"
              className="inline-flex items-center justify-center rounded-xl border border-slate-500 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white transition hover:border-slate-300 hover:bg-white/10"
            >
              Explore IT Services
            </Link>
          </div>

          <div className="gs-hero-stagger mt-9 flex flex-wrap gap-x-6 gap-y-2.5 border-t border-white/15 pt-6 text-sm text-slate-200">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              5+ Years Corporate Experience
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              Remote &amp; On-Site SLA
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              IT, Mobile Apps &amp; AI Ready
            </span>
          </div>
        </div>

        {/* Right: Corporate IT Professionals Photo + Live Operations Card */}
        <div className="gs-hero-panel overflow-hidden rounded-3xl border border-slate-700/80 bg-[#0d1b36]/95 shadow-2xl">
          <div className="relative h-48 w-full overflow-hidden sm:h-56">
            <img
              src="/images/it-engineer.jpg"
              alt="PrimeLayer senior IT engineer monitoring enterprise systems"
              className="h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0d1b36] via-[#0d1b36]/30 to-transparent"
            />
            <div className="absolute right-5 bottom-3 left-5 flex items-center justify-between">
              <span className="font-mono-tech text-xs font-bold tracking-wider text-[#38bdf8] uppercase">
                CORPORATE IT OPERATIONS
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-[#091428]/85 px-3 py-1 text-xs font-semibold text-emerald-300 backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                2–4h SLA
              </span>
            </div>
          </div>

          <div className="space-y-3 p-5 sm:p-6">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-blue-500/20 text-[#60a5fa]">
                  <Monitor className="h-4 w-4" />
                </span>
                <div>
                  <h2 data-bot-target="hero-helpdesk" className="text-sm font-bold text-white">
                    Remote Helpdesk
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-300">Endpoints, VPN &amp; ticketing</p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-sky-500/20 text-[#38bdf8]">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <h2 data-bot-target="hero-m365" className="text-sm font-bold text-white">
                    Microsoft 365
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-300">Email, Teams &amp; Entra ID</p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-emerald-500/20 text-emerald-300">
                  <Server className="h-4 w-4" />
                </span>
                <div>
                  <h2 data-bot-target="hero-infra" className="text-sm font-bold text-white">
                    Infrastructure AMC
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-300">Servers, firewalls &amp; visits</p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-indigo-500/20 text-indigo-300">
                  <Smartphone className="h-4 w-4" />
                </span>
                <div>
                  <h2 data-bot-target="hero-apps" className="text-sm font-bold text-white">
                    Apps &amp; AI Bots
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-300">iOS, Android &amp; automation</p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-white/10 pt-3.5 text-xs text-slate-300">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#38bdf8]" />
                India &amp; Global Remote Support
              </span>
              <Link href="/about" className="font-bold text-[#38bdf8] hover:underline">
                Corporate Experience →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
