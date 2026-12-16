"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import BotSprite from "./BotSprite";

const COLOR_CLASSES = [
  "bot-color-emerald",
  "bot-color-cyan",
  "bot-color-indigo",
  "bot-color-amber",
];

function getRandomVisibleTextTarget(excludeEl: HTMLElement | null): HTMLElement | null {
  const candidates = Array.from(
    document.querySelectorAll<HTMLElement>(
      "[data-bot-target], main h1, main h2, main h3, header h1, header h2, main .font-mono-tech"
    )
  ).filter((el) => {
    // Skip elements inside buttons, links, inputs, or nav
    if (el.closest("nav, button, a, form, footer")) return false;
    const r = el.getBoundingClientRect();
    return (
      r.width > 20 &&
      r.height > 10 &&
      r.top >= 88 &&
      r.bottom <= window.innerHeight - 55
    );
  });

  if (candidates.length === 0) return null;
  const pool =
    candidates.length > 1 && excludeEl
      ? candidates.filter((el) => el !== excludeEl)
      : candidates;
  return pool[Math.floor(Math.random() * pool.length)];
}

export default function InteractiveTextBots() {
  const pathname = usePathname();
  const botElRef = useRef<HTMLDivElement>(null);

  const [scanning, setScanning] = useState(false);
  const [tiltDeg, setTiltDeg] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const botEl = botElRef.current;
    if (!botEl) return;

    let cancelled = false;
    let currentX = window.innerWidth * 0.68;
    let currentY = 120;
    let targetX = currentX;
    let targetY = currentY;
    let lastTargetEl: HTMLElement | null = null;
    let colorStep = 0;
    let isScrolling = false;
    let scrollStopTimer: ReturnType<typeof setTimeout> | null = null;
    let triggerCycleResolve: (() => void) | null = null;

    const pointer = { x: -9999, y: -9999, active: false };
    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };
    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onScroll = () => {
      isScrolling = true;
      setScanning(false);
      if (scrollStopTimer) clearTimeout(scrollStopTimer);
      scrollStopTimer = setTimeout(() => {
        isScrolling = false;
        // Wake up drone right away wherever the user stopped scrolling!
        if (triggerCycleResolve) {
          triggerCycleResolve();
          triggerCycleResolve = null;
        }
      }, 260);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("scroll", onScroll, { passive: true });

    let rafId = 0;
    let lastTiltUpdate = 0;
    const animateFlight = (now: number) => {
      rafId = requestAnimationFrame(animateFlight);
      const t = now / 1000;

      // Figure-eight aerodynamic hover while idle/cruising
      let goalX = targetX + Math.sin(t * 1.4) * 6;
      let goalY = targetY + Math.sin(t * 2.9) * 5;

      // Cursor avoidance: drone banks and glides away from cursor
      if (pointer.active) {
        const dx = currentX - pointer.x;
        const dy = currentY - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 135 && dist > 1) {
          const push = ((135 - dist) / 135) * 110;
          goalX += (dx / dist) * push;
          goalY += (dy / dist) * push;
        }
      }

      goalX = Math.max(16, Math.min(window.innerWidth - 92, goalX));
      goalY = Math.max(80, Math.min(window.innerHeight - 90, goalY));

      const vx = (goalX - currentX) * 0.085;
      const vy = (goalY - currentY) * 0.085;
      currentX += vx;
      currentY += vy;

      botEl.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0)`;

      // Realistic flight banking tilt proportional to horizontal velocity
      if (now - lastTiltUpdate > 60) {
        lastTiltUpdate = now;
        const clampedTilt = Math.max(-18, Math.min(18, vx * 1.65));
        setTiltDeg(clampedTilt);
      }
    };
    rafId = requestAnimationFrame(animateFlight);

    const sleepOrScrollStop = (ms: number) =>
      new Promise<void>((resolve) => {
        const timer = setTimeout(() => {
          triggerCycleResolve = null;
          resolve();
        }, ms);
        triggerCycleResolve = () => {
          clearTimeout(timer);
          resolve();
        };
      });

    const runDroneLoop = async () => {
      await sleepOrScrollStop(450);

      while (!cancelled) {
        if (isScrolling) {
          await sleepOrScrollStop(220);
          continue;
        }

        const picked = getRandomVisibleTextTarget(lastTargetEl);
        if (!picked) {
          await sleepOrScrollStop(500);
          continue;
        }
        lastTargetEl = picked;

        const rect = picked.getBoundingClientRect();
        targetX = Math.min(
          window.innerWidth - 94,
          Math.max(16, rect.left + Math.min(rect.width * 0.5, 160) - 36)
        );
        targetY = Math.max(82, rect.top - 58);

        setScanning(false);
        await sleepOrScrollStop(850);
        if (cancelled) break;
        if (isScrolling) continue;

        const liveRect = picked.getBoundingClientRect();
        if (liveRect.top >= 80 && liveRect.bottom <= window.innerHeight - 45) {
          targetX = Math.min(
            window.innerWidth - 94,
            Math.max(16, liveRect.left + Math.min(liveRect.width * 0.5, 160) - 36)
          );
          targetY = Math.max(82, liveRect.top - 58);

          setScanning(true);
          picked.classList.add("bot-scanning");
          await sleepOrScrollStop(650);
          if (cancelled) break;

          picked.classList.remove("bot-scanning");
          if (!isScrolling) {
            COLOR_CLASSES.forEach((cls) => picked.classList.remove(cls));
            picked.classList.add(COLOR_CLASSES[colorStep % COLOR_CLASSES.length]);
            colorStep++;
          }

          await sleepOrScrollStop(900);
        }

        setScanning(false);
        await sleepOrScrollStop(250);
      }
    };

    runDroneLoop();

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      if (scrollStopTimer) clearTimeout(scrollStopTimer);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  return (
    <div
      ref={botElRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-30 will-change-transform"
      style={{ transform: "translate3d(68vw, 120px, 0)" }}
    >
      <BotSprite scanning={scanning} tiltDeg={tiltDeg} />
    </div>
  );
}
