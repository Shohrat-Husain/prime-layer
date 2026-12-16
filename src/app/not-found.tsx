import Link from "next/link";
import FooterAndFloat from "@/components/FooterAndFloat";
import Navbar from "@/components/Navbar";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-[70vh] flex-col items-center justify-center bg-[#f8fafc] px-6 pt-24 pb-16 text-center text-[#0f172a]">
        <span className="rounded-full bg-blue-100 px-3.5 py-1 font-mono-tech text-xs font-bold text-[#2563eb]">
          404 · PAGE NOT FOUND
        </span>
        <h1 className="font-display mt-4 mb-3 text-4xl font-bold">
          This page could not be found.
        </h1>
        <p className="mb-7 max-w-md text-sm text-[#475569]">
          The page you are looking for may have moved. Return to the PrimeLayer homepage or contact
          our team directly.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-xl bg-[#2563eb] px-6 py-3 text-sm font-bold text-white hover:bg-[#1d4ed8]"
          >
            Back to Home
          </Link>
          <Link
            href="/contact"
            className="rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-[#0f172a] hover:border-[#2563eb]"
          >
            Contact Support
          </Link>
        </div>
      </main>
      <FooterAndFloat />
    </>
  );
}
