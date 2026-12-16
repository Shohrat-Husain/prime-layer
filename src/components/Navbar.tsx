"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2, ChevronRight, CreditCard, Home, Layers, Mail, Menu, X } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/siteContent";
import WhatsAppIcon from "./WhatsAppIcon";

const NAV_LINKS = [
  { href: "/", icon: Home, label: "Home", subtitle: "Corporate IT Overview" },
  { href: "/services", icon: Layers, label: "IT Services", subtitle: "Helpdesk, M365, Apps & AI" },
  { href: "/pricing", icon: CreditCard, label: "Pricing", subtitle: "Silver, Gold & Platinum AMC" },
  { href: "/about", icon: Building2, label: "About Us", subtitle: "Active Corporate Experience" },
  { href: "/contact", icon: Mail, label: "Contact", subtitle: "Email & Direct WhatsApp" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const whatsappHref = buildWhatsAppUrl(
    "Hi PrimeLayer IT & AI, I would like to discuss Corporate IT Support, AMC, or Apps/AI solutions."
  );

  return (
    <>
      {/* Fixed Navbar: ALWAYS pinned at top on scroll */}
      <div
        className={`fixed top-0 right-0 left-0 z-50 h-[68px] transition-colors duration-150 ${
          scrolled
            ? "border-b border-slate-800 bg-[#091428]/95 shadow-lg shadow-slate-950/25 backdrop-blur-lg"
            : "border-b border-white/10 bg-[#091428]/92 backdrop-blur-md"
        }`}
      >
        <nav
          className="mx-auto flex h-full w-[min(1200px,92%)] items-center justify-between"
          aria-label="Main navigation"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-white active:opacity-80"
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-[#2563eb] to-[#0ea5e9] text-sm font-black text-white shadow-md shadow-blue-500/30">
              PL
            </span>
            <span>
              {SITE_CONFIG.brandName}{" "}
              <span className="text-[#38bdf8]">{SITE_CONFIG.brandSuffix}</span>
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden items-center gap-7 text-[0.92rem] font-medium text-slate-300 lg:flex">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`py-1 transition-colors ${
                    active ? "font-bold text-[#38bdf8]" : "hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[#25d366]/45 bg-[#25d366]/10 px-4 py-2.5 text-xs font-bold text-[#4ade80] transition hover:bg-[#25d366] hover:text-[#062111]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#2563eb] px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-blue-600/25 transition hover:bg-[#1d4ed8]"
            >
              Free IT Audit ↗
            </Link>
          </div>

          {/* Sleek Mobile Hamburger Trigger */}
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobileFullDrawer"
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-3 text-xs font-bold text-white transition active:scale-95 lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            <span>{open ? "Close" : "Menu"}</span>
          </button>
        </nav>
      </div>

      {/* Redesigned Sleek Full-Width Right-to-Left Executive Drawer */}
      <div
        id="mobileFullDrawer"
        aria-hidden={!open}
        className={`fixed inset-0 z-[100] flex h-[100dvh] w-full flex-col justify-between overflow-y-auto bg-[linear-gradient(165deg,#071021_0%,#0b1933_55%,#081224_100%)] px-5 py-5 text-white transition-transform duration-200 ease-out lg:hidden ${
          open ? "translate-x-0 pointer-events-auto" : "translate-x-full pointer-events-none"
        }`}
      >
        {/* Subtle Drawer Ambient Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -right-16 h-64 w-64 rounded-full bg-[#2563eb]/20 blur-[90px]"
        />

        {/* Drawer Top Bar */}
        <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-4">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="inline-flex items-center gap-2.5 font-display text-lg font-bold text-white"
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-[#2563eb] to-[#0ea5e9] text-sm font-black text-white shadow-md shadow-blue-500/30">
              PL
            </span>
            <span>
              {SITE_CONFIG.brandName}{" "}
              <span className="text-[#38bdf8]">{SITE_CONFIG.brandSuffix}</span>
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close navigation menu"
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3 text-xs font-bold text-white active:scale-95"
          >
            <X className="h-4 w-4" />
            <span>Close</span>
          </button>
        </div>

        {/* Clean Icon-Based Navigation List (No Numbering) */}
        <div className="relative z-10 my-4 flex flex-col divide-y divide-white/10">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`group flex items-center justify-between rounded-xl px-3 py-3.5 transition active:scale-[0.98] ${
                  active ? "bg-white/[0.07]" : "hover:bg-white/[0.04]"
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${
                      active
                        ? "bg-[#2563eb] text-white shadow-sm shadow-blue-500/40"
                        : "bg-white/[0.06] text-slate-300"
                    }`}
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <div
                      className={`font-display text-base font-bold ${
                        active ? "text-[#38bdf8]" : "text-white"
                      }`}
                    >
                      {item.label}
                    </div>
                    <div className="text-xs text-slate-400">{item.subtitle}</div>
                  </div>
                </div>

                <ChevronRight
                  className={`h-5 w-5 transition-transform group-hover:translate-x-0.5 ${
                    active ? "text-[#38bdf8]" : "text-slate-500"
                  }`}
                />
              </Link>
            );
          })}
        </div>

        {/* Drawer Bottom Direct Support Card & CTAs */}
        <div className="relative z-10 space-y-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
          <div className="flex items-center justify-between text-xs text-slate-300">
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="inline-flex items-center gap-1.5 font-medium text-[#38bdf8] hover:underline"
            >
              <Mail className="h-3.5 w-3.5" />
              {SITE_CONFIG.email}
            </a>
            <span className="rounded-full bg-emerald-400/15 px-2.5 py-0.5 font-mono-tech text-[0.65rem] font-bold text-emerald-300">
              2–4h SLA
            </span>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="inline-flex w-full items-center justify-center rounded-xl bg-[#2563eb] px-4 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/25 active:scale-[0.98]"
            >
              Get Free IT Audit ↗
            </Link>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25d366] px-4 py-3 text-sm font-bold text-[#052e16] active:scale-[0.98]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp Connect
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
