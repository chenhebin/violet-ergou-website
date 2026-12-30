"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useProfile } from "./ProfileContext";

gsap.registerPlugin(ScrollTrigger);

declare global {
  interface Window {
    __lenis?: Lenis | null;
  }
}

export function smoothScrollTo(
  target: string | number,
  options?: { immediate?: boolean; offset?: number }
) {
  const lenis = window.__lenis;
  if (lenis) {
    lenis.scrollTo(target, {
      immediate: options?.immediate ?? false,
      offset: options?.offset ?? 0,
      duration: options?.immediate ? 0 : 1.15,
    });
    return;
  }
  if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: options?.immediate ? "auto" : "smooth" });
  } else {
    const el = document.querySelector(target);
    if (el) el.scrollIntoView({ behavior: options?.immediate ? "auto" : "smooth" });
  }
}

export function setGlobalScrollLocked(locked: boolean) {
  const lenis = window.__lenis;
  if (locked) {
    lenis?.stop();
    document.body.style.overflow = "hidden";
  } else {
    lenis?.start();
    document.body.style.overflow = "";
  }
}

/**
 * 1:1 复刻原站 Lenis 平滑滚动 + ScrollTrigger 同步 + 浏览器失焦标题趣味切换
 */
export function SmoothScroll() {
  const profile = useProfile();

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenis.on("scroll", ScrollTrigger.update);
    const rafCb = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(rafCb);
    gsap.ticker.lagSmoothing(0);

    const originalTitle = profile.meta.siteTitle;
    const handleVisibility = () => {
      document.title = document.hidden ? profile.meta.blurredTabTitle : originalTitle;
    };
    document.addEventListener("visibilitychange", handleVisibility);

    window.__lenis = lenis;

    const timer = window.setTimeout(() => ScrollTrigger.refresh(), 400);

    return () => {
      window.clearTimeout(timer);
      gsap.ticker.remove(rafCb);
      lenis.destroy();
      document.removeEventListener("visibilitychange", handleVisibility);
      delete window.__lenis;
    };
  }, [profile.meta.blurredTabTitle, profile.meta.siteTitle]);

  return null;
}
