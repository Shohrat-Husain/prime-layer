"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import ContactSection from "@/components/ContactSection";
import FooterAndFloat from "@/components/FooterAndFloat";
import Navbar from "@/components/Navbar";
import PageHeader from "@/components/PageHeader";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";

function ContactWithQuery() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get("service") || "";
  const [selectedService, setSelectedService] = useState(initialService);

  return (
    <ContactSection
      selectedService={selectedService}
      onServiceChange={setSelectedService}
    />
  );
}

export default function ContactPage() {
  return (
    <SmoothScrollProvider>
      <Navbar />
      <main className="bg-[#f8fafc] text-[#0f172a]">
        <PageHeader
          eyebrow="GET IN TOUCH · EMAIL & WHATSAPP"
          title="Let's solve your"
          highlight="IT & engineering needs."
          description="Send us an email inquiry or connect immediately on WhatsApp. Typical response time: 2–4 business hours."
          backgroundImage="/images/app-team.jpg"
        />
        <Suspense fallback={<div className="py-20 text-center text-slate-600">Loading form…</div>}>
          <ContactWithQuery />
        </Suspense>
      </main>
      <FooterAndFloat />
    </SmoothScrollProvider>
  );
}
