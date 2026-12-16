import type { Metadata, Viewport } from "next";
import "./globals.css";

const faviconSvg = encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#3c82f6'/><stop offset='1' stop-color='#58d5e8'/></linearGradient></defs><rect width='64' height='64' rx='16' fill='url(%23g)'/><text x='32' y='43' font-family='Arial' font-weight='900' font-size='32' text-anchor='middle' fill='#07162f'>PL</text></svg>"
);

export const metadata: Metadata = {
  title: "PrimeLayer IT & AI | Reliable IT. Full-Stack & AI Solutions.",
  description:
    "PrimeLayer IT & AI provides dependable remote IT support, Microsoft 365 assistance, infrastructure services, plus Full-Stack Web Engineering (Next.js, Three.js, GSAP) and custom Backend AI automation.",
  alternates: {
    canonical: "https://primelayer.in/",
  },
  icons: {
    icon: `data:image/svg+xml,${faviconSvg}`,
  },
  openGraph: {
    title: "PrimeLayer IT & AI | Reliable IT. Full-Stack & AI Solutions.",
    description:
      "Practical IT support, Full-Stack web engineering, and custom AI automation for growing businesses.",
    type: "website",
    url: "https://primelayer.in/",
    images: ["https://primelayer.in/og-image.jpg"],
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a1730",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "PrimeLayer IT & AI",
  url: "https://primelayer.in",
  email: "support@primelayer.in",
  description:
    "Remote IT support, Microsoft 365 assistance, IT onboarding, infrastructure support, Full-Stack web development, and AI automation for growing businesses.",
  areaServed: ["IN", "Worldwide"],
  slogan: "Reliable IT. Clear Solutions. Powered by Full-Stack & AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@500;600&family=Outfit:wght@500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
