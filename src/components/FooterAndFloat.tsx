"use client";

import Link from "next/link";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/siteContent";
import WhatsAppIcon from "./WhatsAppIcon";

export default function FooterAndFloat() {
  const waHref = buildWhatsAppUrl(
    "Hi PrimeLayer IT & AI, I need Corporate IT Support, AMC, or App/AI solutions."
  );

  return (
    <>
      <footer className="bg-[#091428] py-10 text-slate-300">
        <div className="relative z-20 mx-auto flex w-[min(1200px,92%)] flex-col gap-6">
          <div className="flex flex-col items-start justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 font-display text-lg font-bold text-white"
            >
              <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-[#2563eb] to-[#0ea5e9] text-xs font-black text-white">
                PL
              </span>
              <span>
                {SITE_CONFIG.brandName}{" "}
                <span className="text-[#38bdf8]">{SITE_CONFIG.brandSuffix}</span>
              </span>
            </Link>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-slate-300"
            >
              <Link href="/" className="hover:text-white">
                Home
              </Link>
              <Link href="/services" className="hover:text-white">
                IT Services
              </Link>
              <Link href="/pricing" className="hover:text-white">
                Pricing
              </Link>
              <Link href="/about" className="hover:text-white">
                About Us
              </Link>
              <Link href="/contact" className="hover:text-white">
                Contact
              </Link>
            </nav>
          </div>

          <div className="flex flex-col items-start justify-between gap-3 text-xs text-slate-400 sm:flex-row sm:items-center sm:text-sm">
            <span>© {new Date().getFullYear()} PrimeLayer IT &amp; AI. All rights reserved.</span>
            <div className="flex flex-wrap items-center gap-5">
              <a href={`mailto:${SITE_CONFIG.email}`} className="text-[#38bdf8] hover:underline">
                {SITE_CONFIG.email}
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#4ade80] hover:underline"
              >
                WhatsApp Support ↗
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Widget */}
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed right-4 bottom-4 z-50 inline-flex h-13 items-center gap-2 rounded-full bg-[#25d366] px-4 text-[#052e16] shadow-xl shadow-emerald-600/30 transition hover:scale-105 hover:bg-[#20ba5a] lg:right-6 lg:bottom-6"
      >
        <WhatsAppIcon className="relative z-10 h-6 w-6" />
        <span className="hidden text-xs font-bold sm:inline">WhatsApp</span>
        <span
          className="wa-pulse pointer-events-none absolute inset-0 rounded-full border-2 border-[#25d366]"
          aria-hidden="true"
        />
      </a>
    </>
  );
}
