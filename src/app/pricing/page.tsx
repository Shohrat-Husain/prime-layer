import FooterAndFloat from "@/components/FooterAndFloat";
import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import PricingSection from "@/components/PricingSection";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";

export const metadata = {
  title: "IT AMC Plans & App Pricing | PrimeLayer IT & AI",
  description:
    "Transparent monthly IT AMC plans (Silver ₹15,000, Gold ₹30,000, Platinum ₹50,000) plus custom Mobile Apps, Full-Stack & AI project retainers.",
};

export default function PricingPage() {
  return (
    <SmoothScrollProvider>
      <Navbar />
      <main className="bg-[#f8fafc] text-[#0f172a]">
        <PageHeader
          eyebrow="AMC PLANS & ENGINEERING RETAINERS"
          title="Transparent pricing for"
          highlight="growing teams."
          description="Select an ongoing Corporate IT Annual Maintenance Contract (AMC) or request a custom sprint quote for Mobile Apps, Web platforms, and AI automation."
          backgroundImage="/images/strategy-meeting.jpg"
        />
        <PricingSection />
      </main>
      <FooterAndFloat />
    </SmoothScrollProvider>
  );
}
