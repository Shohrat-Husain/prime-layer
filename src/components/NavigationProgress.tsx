"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

export default function NavigationProgress() {
  const pathname = usePathname();
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const hideRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    // Route change completed: finish bar cleanly
    if (timerRef.current) clearInterval(timerRef.current);
    if (loading) {
      setProgress(100);
      hideRef.current = setTimeout(() => {
        setLoading(false);
        setProgress(0);
      }, 220);
    }
    return () => {
      if (hideRef.current) clearTimeout(hideRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    const onDocumentClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const anchor = (e.target as HTMLElement | null)?.closest("a[href]") as
        | HTMLAnchorElement
        | null;
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || !href.startsWith("/") || href.startsWith("//")) return;
      const targetPath = href.split("?")[0].split("#")[0];
      if (targetPath === pathname) return;

      if (hideRef.current) clearTimeout(hideRef.current);
      if (timerRef.current) clearInterval(timerRef.current);

      setLoading(true);
      setProgress(28);
      timerRef.current = setInterval(() => {
        setProgress((prev) => (prev < 86 ? prev + 10 : prev));
      }, 110);
    };

    document.addEventListener("click", onDocumentClick);
    return () => {
      document.removeEventListener("click", onDocumentClick);
      if (timerRef.current) clearInterval(timerRef.current);
      if (hideRef.current) clearTimeout(hideRef.current);
    };
  }, [pathname]);

  if (!loading) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 right-0 left-0 z-[200] h-[3px] bg-transparent"
    >
      <div
        className="h-full bg-gradient-to-r from-[#2563eb] via-[#38bdf8] to-[#22d3ee] shadow-[0_0_12px_rgba(56,189,248,0.8)] transition-[width] duration-150 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
