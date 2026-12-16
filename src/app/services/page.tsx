import Link from "next/link";
import ExpertiseSection from "@/components/ExpertiseSection";
import FooterAndFloat from "@/components/FooterAndFloat";
import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import ServicesSection from "@/components/ServicesSection";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";

export const metadata = {
  title: "IT Services, Mobile Apps & AI Solutions | PrimeLayer IT & AI",
  description:
    "Corporate IT helpdesk, Microsoft 365 administration, onboarding, infrastructure support, plus Mobile & Web App development and AI automation.",
};

export default function ServicesPage() {
  return (
    <SmoothScrollProvider>
      <Navbar />
      <main className="bg-white text-[#0f172a]">
        <PageHeader
          eyebrow="CORPORATE IT SERVICES · APPS · AI"
          title="End-to-end IT operations,"
          highlight="engineered for stability."
          description="From L1–L3 remote helpdesk, Microsoft 365 security, and employee laptop onboarding to custom iOS/Android Mobile Apps and AI workflow automation."
          backgroundImage="/images/server-infra.jpg"
        />

        <ServicesSection showDetails />
        <ExpertiseSection />

        <section className="bg-[#f8fafc] py-16">
          <div className="relative z-20 mx-auto flex w-[min(1200px,92%)] flex-col items-start justify-between gap-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm md:flex-row md:items-center">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#0f172a]">
                Need a tailored Corporate IT SLA or App build?
              </h2>
              <p className="mt-1 text-sm text-[#475569]">
                Compare our monthly AMC plans or book a free 20-minute IT infrastructure audit.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/pricing"
                className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-xs font-bold text-[#0f172a] hover:border-[#2563eb]"
              >
                View AMC Pricing
              </Link>
              <Link
                href="/contact"
                className="rounded-xl bg-[#2563eb] px-6 py-3 text-xs font-bold text-white hover:bg-[#1d4ed8]"
              >
                Book Free IT Audit →
              </Link>
            </div>
          </div>
        </section>
      </main>
      <FooterAndFloat />
    </SmoothScrollProvider>
  );
}
