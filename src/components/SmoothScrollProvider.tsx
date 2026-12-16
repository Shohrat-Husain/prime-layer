"use client";

import { useEffect, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import InteractiveTextBots from "./InteractiveTextBots";
import NavigationProgress from "./NavigationProgress";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScrollProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 60);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <NavigationProgress />
      <InteractiveTextBots />
      {children}
    </>
  );
}
