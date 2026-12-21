import FooterAndFloat from "@/components/FooterAndFloat";
import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import PricingSection from "@/components/PricingSection";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";

export const metadata = {
  title: "IT AMC Plans & Pricing | PrimeLayer IT",
  description:
    "Transparent monthly IT AMC plans (Silver ₹15,000, Gold ₹30,000, Platinum ₹50,000) for dependable corporate IT support and infrastructure management.",
};

export default function PricingPage() {
  return (
    <SmoothScrollProvider>
      <Navbar />
      <main className="bg-[#f8fafc] text-[#0f172a]">
        <PageHeader
          eyebrow="IT AMC PLANS"
          title="Transparent pricing for"
          highlight="growing teams."
          description="Select an ongoing Corporate IT Annual Maintenance Contract (AMC) tailored to your team size and support hours."
          backgroundImage="/images/strategy-meeting.jpg"
        />
        <PricingSection />
      </main>
      <FooterAndFloat />
    </SmoothScrollProvider>
  );
}
