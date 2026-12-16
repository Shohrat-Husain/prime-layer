import Link from "next/link";
import FooterAndFloat from "@/components/FooterAndFloat";
import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import TeamProcessSection from "@/components/TeamProcessSection";

export const metadata = {
  title: "About Us & Corporate IT Experience | PrimeLayer IT & AI",
  description:
    "Meet our corporate-experienced IT consultants, Microsoft 365 engineers, mobile app developers, and AI architects actively working in enterprise environments.",
};

const CORPORATE_TOOLS = [
  "Microsoft 365 & Exchange Online",
  "Microsoft Entra ID / Active Directory",
  "Intune & Endpoint Security",
  "VPN, Firewall & Network Hygiene",
  "ITIL / SLA Ticket Governance",
  "Zero-Touch Laptop Onboarding",
  "Next.js, React Native & Mobile Apps",
  "Python, FastAPI & AI RAG Bots",
];

export default function AboutPage() {
  return (
    <SmoothScrollProvider>
      <Navbar />
      <main className="bg-white text-[#0f172a]">
        <PageHeader
          eyebrow="ABOUT US · ACTIVE CORPORATE EXPERIENCE"
          title="Real corporate IT experience,"
          highlight="not just theory."
          description="Our engineers actively work inside live corporate IT ecosystems—managing Microsoft 365 tenants, endpoint security, employee onboarding, SLA service desks, and custom software & AI workflows."
        />

        {/* Corporate Team Photography + Standards Bar */}
        <section className="border-b border-slate-200 bg-[#f8fafc] py-12">
          <div className="relative z-20 mx-auto grid w-[min(1200px,92%)] grid-cols-1 items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="mb-3 font-mono-tech text-xs font-bold tracking-[0.16em] text-[#2563eb] uppercase">
                ENTERPRISE PLATFORMS WE ACTIVELY MANAGE
              </div>
              <h2 className="font-display mb-4 text-2xl font-bold text-[#0f172a]">
                Hands-on corporate IT &amp; engineering execution.
              </h2>
              <div className="flex flex-wrap gap-2.5">
                {CORPORATE_TOOLS.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-slate-200 bg-white px-4 py-2 font-mono-tech text-xs font-medium text-slate-700 shadow-xs"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-md">
              <img
                src="/images/app-team.jpg"
                alt="Corporate professionals collaborating on enterprise solutions"
                className="h-60 w-full object-cover"
              />
            </div>
          </div>
        </section>

        <TeamProcessSection showCorporateExperience />

        <section className="bg-[#f8fafc] py-16">
          <div className="relative z-20 mx-auto flex w-[min(1200px,92%)] flex-col items-start justify-between gap-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm md:flex-row md:items-center">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#0f172a]">
                Want experienced corporate IT professionals on your side?
              </h2>
              <p className="mt-1 text-sm text-[#475569]">
                Schedule an audit or connect directly on WhatsApp with our lead consultant.
              </p>
            </div>
            <Link
              href="/contact"
              className="rounded-xl bg-[#2563eb] px-6 py-3.5 text-xs font-bold text-white hover:bg-[#1d4ed8]"
            >
              Talk to Our Team →
            </Link>
          </div>
        </section>
      </main>
      <FooterAndFloat />
    </SmoothScrollProvider>
  );
}
