"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Check, Clock, Copy, Mail, MapPin, MessageSquare } from "lucide-react";
import { SERVICE_OPTIONS, SITE_CONFIG, buildWhatsAppUrl } from "@/data/siteContent";
import WhatsAppIcon from "./WhatsAppIcon";

interface ContactSectionProps {
  selectedService: string;
  onServiceChange: (service: string) => void;
}

interface NoticeState {
  type: "success" | "error";
  text: string;
}

const QUICK_CHIPS = [
  "Remote IT support",
  "Microsoft 365 & email",
  "IT AMC - Gold Plan",
  "Mobile & Web App Development (iOS / Android / Next.js)",
  "Custom AI Chatbot / RAG / Automation",
];

export default function ContactSection({
  selectedService,
  onServiceChange,
}: ContactSectionProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(selectedService);
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState<NoticeState | null>(null);
  const [fallbackMailto, setFallbackMailto] = useState<string | null>(null);
  const [fallbackText, setFallbackText] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
    }
  }, [selectedService]);

  const buildInquirySummary = () =>
    [
      "Hi PrimeLayer IT & AI,",
      `Name: ${name.trim() || "Visitor"}`,
      `Email: ${email.trim() || "Not provided"}`,
      phone.trim() ? `Phone: ${phone.trim()}` : null,
      `Service: ${service || "General Inquiry"}`,
      `Requirement: ${message.trim() || "I would like to discuss my technology needs."}`,
    ]
      .filter(Boolean)
      .join("\n");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setNotice(null);
    setFallbackMailto(null);
    setFallbackText(null);

    if (!name.trim() || !email.trim() || !service.trim() || !message.trim()) {
      setNotice({
        type: "error",
        text: "Please fill in your name, work email, service, and requirement.",
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          service: service.trim(),
          message: message.trim(),
          botcheck,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        mode?: string;
        message?: string;
        error?: string;
        mailtoUrl?: string;
        formattedText?: string;
      };

      if (!res.ok || !data.ok) {
        setNotice({
          type: "error",
          text: data.error || `Something went wrong. Please email ${SITE_CONFIG.email}.`,
        });
        return;
      }

      if (data.mode === "mailto_fallback" && data.mailtoUrl) {
        setFallbackMailto(data.mailtoUrl);
        setFallbackText(data.formattedText || buildInquirySummary());
        setNotice({
          type: "success",
          text:
            data.message ||
            `Your inquiry is ready! Opening your email app for ${SITE_CONFIG.email}.`,
        });
        window.location.href = data.mailtoUrl;
        return;
      }

      setNotice({
        type: "success",
        text: data.message || "Thank you! Your inquiry has been sent. We will contact you shortly.",
      });
      setName("");
      setEmail("");
      setPhone("");
      setService("");
      setMessage("");
      onServiceChange("");
    } catch {
      const summary = buildInquirySummary();
      const mailto = `mailto:${encodeURIComponent(SITE_CONFIG.email)}?subject=${encodeURIComponent(
        `New PrimeLayer Inquiry: ${service || "Support"}`
      )}&body=${encodeURIComponent(summary)}`;
      setFallbackMailto(mailto);
      setFallbackText(summary);
      setNotice({
        type: "error",
        text: "Network error reaching server. You can send via your Email app or WhatsApp below.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleWhatsAppSend = () => {
    const url = buildWhatsAppUrl(buildInquirySummary());
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleCopy = async () => {
    if (!fallbackText) return;
    try {
      await navigator.clipboard.writeText(fallbackText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard failures
    }
  };

  const directWaHref = buildWhatsAppUrl(
    "Hi PrimeLayer IT & AI, I would like to connect regarding IT Support, Apps, or AI services."
  );

  return (
    <section
      id="contact"
      className="scroll-mt-[76px] border-t border-slate-200 bg-[#f8fafc] pt-24 pb-20 text-[#0f172a] lg:pt-28 lg:pb-24"
    >
      <div className="relative z-20 mx-auto w-[min(1200px,92%)]">
        <div className="mx-auto mb-12 max-w-[700px] text-center">
          <div className="font-mono-tech text-xs font-bold tracking-[0.16em] text-[#2563eb] uppercase">
            GET IN TOUCH
          </div>
          <h2 className="font-display mt-3 mb-3 text-[clamp(1.85rem,4vw,2.75rem)] leading-[1.2] font-bold tracking-tight text-[#0f172a]">
            Let&apos;s make{" "}
            <span data-bot-target="contact-heading" className="text-[#2563eb]">
              IT easier.
            </span>
          </h2>
          <p className="text-base text-[#475569]">
            Send us an email inquiry or connect immediately on WhatsApp—for corporate IT support,
            AMC plans, Mobile/Web Apps, or AI automation.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-[0.88fr_1.12fr]">
          {/* Left Navy Info Panel (Matched Full Height) */}
          <div className="flex h-full flex-col justify-between rounded-3xl bg-[#091428] p-7 text-white shadow-xl lg:p-9">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 font-mono-tech text-[0.7rem] font-bold tracking-wider text-[#38bdf8]">
                <span className="h-2 w-2 rounded-full bg-[#38bdf8]" />
                START A CONVERSATION
              </div>
              <h3 data-bot-target="contact-panel" className="font-display mt-5 mb-2.5 text-2xl font-bold text-white">
                What can we help you solve?
              </h3>
              <p className="mb-7 text-sm leading-relaxed text-slate-300">
                Whether you need daily corporate IT support, Microsoft 365 help, or a custom App /
                AI system, message us directly.
              </p>

              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-blue-500/20 text-[#60a5fa]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <strong className="block text-sm text-white">Email</strong>
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="text-sm text-[#38bdf8] underline underline-offset-4 hover:text-white"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-emerald-500/20 text-[#4ade80]">
                    <MessageSquare className="h-4 w-4" />
                  </span>
                  <div>
                    <strong className="block text-sm text-white">WhatsApp Direct</strong>
                    <a
                      href={directWaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-[#4ade80] underline underline-offset-4 hover:text-white"
                    >
                      Chat immediately on WhatsApp ↗
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/10 text-slate-300">
                    <Clock className="h-4 w-4" />
                  </span>
                  <div>
                    <strong className="block text-sm text-white">Support model</strong>
                    <span className="text-sm text-slate-300">
                      Remote-first · On-site by appointment
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/10 text-slate-300">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <strong className="block text-sm text-white">Serving</strong>
                    <span className="text-sm text-slate-300">
                      India and remote clients worldwide
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-xs leading-relaxed text-slate-300">
              <strong className="block text-white">SLA Response Guarantee</strong>
              Priority IT &amp; project inquiries answered within 2–4 business hours.
            </div>
          </div>

          {/* Right White Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="grid gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:p-9"
          >
            <div className="flex flex-wrap gap-2 pb-1">
              {QUICK_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => {
                    setService(chip);
                    onServiceChange(chip);
                  }}
                  className={`cursor-pointer rounded-full border px-3 py-1 font-mono-tech text-[0.7rem] font-semibold transition ${
                    service === chip
                      ? "border-[#2563eb] bg-blue-50 text-[#2563eb]"
                      : "border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 hover:text-[#0f172a]"
                  }`}
                >
                  {chip.split(" (")[0]}
                </button>
              ))}
            </div>

            {notice && (
              <div
                role="status"
                aria-live="polite"
                className={`rounded-xl px-4 py-3 text-sm font-medium ${
                  notice.type === "success"
                    ? "border border-emerald-200 bg-emerald-50 text-emerald-800"
                    : "border border-rose-200 bg-rose-50 text-rose-800"
                }`}
              >
                {notice.text}
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="grid gap-1.5">
                <label htmlFor="name" className="text-xs font-bold text-[#0f172a]">
                  Your name
                </label>
                <input
                  id="name"
                  name="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  autoComplete="name"
                  required
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-[#0f172a] placeholder-slate-400 outline-none transition focus:border-[#2563eb] focus:ring-3 focus:ring-blue-500/15"
                />
              </div>

              <div className="grid gap-1.5">
                <label htmlFor="email" className="text-xs font-bold text-[#0f172a]">
                  Work email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  autoComplete="email"
                  required
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-[#0f172a] placeholder-slate-400 outline-none transition focus:border-[#2563eb] focus:ring-3 focus:ring-blue-500/15"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="grid gap-1.5">
                <label htmlFor="phone" className="text-xs font-bold text-[#0f172a]">
                  Phone / WhatsApp (optional)
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  autoComplete="tel"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-[#0f172a] placeholder-slate-400 outline-none transition focus:border-[#2563eb] focus:ring-3 focus:ring-blue-500/15"
                />
              </div>

              <div className="grid gap-1.5">
                <label htmlFor="service" className="text-xs font-bold text-[#0f172a]">
                  What do you need help with?
                </label>
                <select
                  id="service"
                  name="service"
                  value={service}
                  onChange={(e) => {
                    setService(e.target.value);
                    onServiceChange(e.target.value);
                  }}
                  required
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-[#0f172a] outline-none transition focus:border-[#2563eb] focus:ring-3 focus:ring-blue-500/15"
                >
                  <option value="">Choose a service</option>
                  <optgroup label="Corporate IT Support &amp; Infrastructure">
                    {SERVICE_OPTIONS.itSupport.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Apps, Full-Stack &amp; AI">
                    {SERVICE_OPTIONS.fullStackAi.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </optgroup>
                  <option value="Other / not sure yet">Other / not sure yet</option>
                </select>
              </div>
            </div>

            <div className="grid gap-1.5">
              <label htmlFor="message" className="text-xs font-bold text-[#0f172a]">
                Tell us about your requirement
              </label>
              <textarea
                id="message"
                name="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe your corporate IT support, Microsoft 365, Mobile/Web App, or AI needs…"
                required
                className="min-h-[115px] w-full resize-y rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-[#0f172a] placeholder-slate-400 outline-none transition focus:border-[#2563eb] focus:ring-3 focus:ring-blue-500/15"
              />
            </div>

            <input
              type="checkbox"
              name="botcheck"
              checked={botcheck}
              onChange={(e) => setBotcheck(e.target.checked)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="pointer-events-none absolute -left-[9999px] h-0 w-0 opacity-0"
            />

            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#2563eb] px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-blue-600/20 transition hover:bg-[#1d4ed8] disabled:cursor-wait disabled:opacity-70"
              >
                {submitting ? "Sending Inquiry…" : "Send Email Inquiry →"}
              </button>

              <button
                type="button"
                onClick={handleWhatsAppSend}
                className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#25d366] px-6 py-3.5 text-sm font-bold text-[#052e16] shadow-md shadow-emerald-600/20 transition hover:bg-[#20ba5a]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Send via WhatsApp
              </button>
            </div>

            {fallbackMailto && (
              <div className="flex flex-wrap gap-2.5 pt-1">
                <a
                  href={fallbackMailto}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-[#0f172a] hover:border-[#2563eb]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Open Email App
                </a>
                {fallbackText && (
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-[#0f172a] hover:border-[#2563eb]"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    {copied ? "Copied!" : "Copy Inquiry Text"}
                  </button>
                )}
              </div>
            )}

            <p className="text-xs text-[#475569]">
              We usually respond within 2–4 business hours. Direct email:{" "}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="font-semibold text-[#2563eb] underline"
              >
                {SITE_CONFIG.email}
              </a>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
