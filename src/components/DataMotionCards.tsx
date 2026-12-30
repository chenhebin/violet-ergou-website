"use client";

import gsap from "gsap";
import React, { useEffect, useRef, useState } from "react";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle2, X } from "lucide-react";
import { MetricMotionCard } from "@/data/profile";
import { MotionCardBlobSvg, PlayfulSticker } from "./BrandArt";
import { useProfile } from "./ProfileContext";
import { setGlobalScrollLocked } from "./SmoothScroll";

gsap.registerPlugin(InertiaPlugin, ScrollTrigger);

/**
 * 模块 3：1:1 复刻原站 MotionCards（真实 GSAP InertiaPlugin 物理惯性甩卡 + 漂浮彩色对话标签）
 * - 巨型主标题 + 衬线斜体副标题 + 弹性弹出贴纸 + 手绘下划线描边动画
 * - 4 张交错倾斜大卡 + 背后巨型有机蓝色 Blob + 3 枚彩色气泡标签，均搭载真实 `InertiaPlugin` 离开甩出并回弹
 * - 点击任意战绩卡弹出王静茹「数据溯源弹窗」
 */
export function DataMotionCards() {
  const profile = useProfile();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [selectedCard, setSelectedCard] = useState<MetricMotionCard | null>(null);

  useEffect(() => {
    if (!selectedCard) return;
    setGlobalScrollLocked(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCard(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      setGlobalScrollLocked(false);
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedCard]);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const cleanups: (() => void)[] = [];

    const ctx = gsap.context(() => {
      const isDesktop = window.matchMedia("(min-width: 769px) and (pointer: fine)").matches;

      if (isDesktop) {
        // 1:1 原站 MotionCards 真实 InertiaPlugin 惯性甩卡
        const cards = root.querySelectorAll<HTMLElement>(".motion-card__card");
        cards.forEach((card) => {
          let lastX = 0;
          let lastY = 0;
          let speedX = 0;
          let speedY = 0;

          const startRotation = Number(gsap.getProperty(card, "rotation")) || 0;
          const startX = Number(gsap.getProperty(card, "x")) || 0;
          const startY = Number(gsap.getProperty(card, "y")) || 0;

          const onMove = (e: MouseEvent) => {
            speedX = e.clientX - lastX;
            speedY = e.clientY - lastY;
            lastX = e.clientX;
            lastY = e.clientY;
          };

          const onEnter = (e: MouseEvent) => {
            speedX = 0;
            speedY = 0;
            lastX = e.clientX;
            lastY = e.clientY;
          };

          const onLeave = () => {
            gsap.to(card, {
              inertia: {
                x: { velocity: speedX * 20, end: startX },
                y: { velocity: speedY * 20, end: startY },
                rotation: { velocity: speedX * 1.5, end: startRotation },
              },
            });
          };

          card.addEventListener("mousemove", onMove);
          card.addEventListener("mouseenter", onEnter);
          card.addEventListener("mouseleave", onLeave);
          cleanups.push(() => {
            card.removeEventListener("mousemove", onMove);
            card.removeEventListener("mouseenter", onEnter);
            card.removeEventListener("mouseleave", onLeave);
          });
        });

        // 1:1 原站漂浮彩色标签真实 InertiaPlugin 惯性甩动
        const labels = root.querySelectorAll<HTMLElement>(".motion-card__floating-label");
        labels.forEach((label) => {
          let lastX = 0;
          let lastY = 0;
          let speedX = 0;
          let speedY = 0;

          const startRotation = Number(gsap.getProperty(label, "rotation")) || 0;
          const startX = Number(gsap.getProperty(label, "x")) || 0;
          const startY = Number(gsap.getProperty(label, "y")) || 0;

          const onMove = (e: MouseEvent) => {
            speedX = e.clientX - lastX;
            speedY = e.clientY - lastY;
            lastX = e.clientX;
            lastY = e.clientY;
          };

          const onEnter = (e: MouseEvent) => {
            speedX = 0;
            speedY = 0;
            lastX = e.clientX;
            lastY = e.clientY;
          };

          const onLeave = () => {
            gsap.to(label, {
              inertia: {
                x: { velocity: speedX * 25, end: startX },
                y: { velocity: speedY * 25, end: startY },
                rotation: { velocity: speedX * 2, end: startRotation },
              },
            });
          };

          label.addEventListener("mousemove", onMove);
          label.addEventListener("mouseenter", onEnter);
          label.addEventListener("mouseleave", onLeave);
          cleanups.push(() => {
            label.removeEventListener("mousemove", onMove);
            label.removeEventListener("mouseenter", onEnter);
            label.removeEventListener("mouseleave", onLeave);
          });
        });
      }

      // 入场动效：顶部贴纸弹性弹出 + 手绘下划线描边
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top 72%",
          toggleActions: "play none none reverse",
        },
      });

      const topSticker = root.querySelector(".motion-card__sticker--top svg");
      if (topSticker) {
        gsap.set(topSticker, { scale: 0, opacity: 0, rotation: -30 });
        tl.to(
          topSticker,
          { scale: 1, opacity: 1, rotation: 0, duration: 1.6, ease: "elastic.out(1, 0.4)" },
          0
        );
      }

      const underlinePath = root.querySelector<SVGPathElement>(".motion-card__underline-path");
      if (underlinePath) {
        const pathLen = underlinePath.getTotalLength();
        gsap.set(underlinePath, { strokeDasharray: pathLen, strokeDashoffset: pathLen });
        tl.to(underlinePath, { strokeDashoffset: 0, duration: 1.4, ease: "power2.out" }, 0.2);
      }
    }, root);

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, []);

  const sec = profile.motionCardsSection;

  return (
    <section ref={sectionRef} className="motion-card-section" id="motion-card-section">
      {/* Part 1：超大号标题 + 衬线斜体副标 + 贴纸 + 描边下划线 */}
      <div className="motion-card__heading">
        <h2 className="motion-card__title">
          {sec.titleLine1}
          <br />
          {sec.titleLine2}
        </h2>
        <p className="motion-card__subtitle">
          {sec.italicSubtitle}
          <span className="motion-card__sticker motion-card__sticker--top">
            <PlayfulSticker name="hands" className="w-full h-auto" />
          </span>
        </p>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="100%"
          viewBox="0 0 634 28"
          fill="none"
          className="motion-card__underline-svg"
          aria-hidden="true"
        >
          <path
            className="motion-card__underline-path"
            d="M2 26C41.0237 23.1556 79.9927 19.9419 118.634 15.5521C169.106 9.98633 227.314 2.42393 275.206 2C280.46 2.57436 264.768 4.99488 262.462 5.55556C257.837 6.43078 252.529 7.47009 247.317 8.59146C239.594 10.3556 212.496 15.8393 226.932 19.8051C239.594 22.6359 263.663 21.9521 280.978 21.3504C314.817 19.9829 349.311 16.7419 383.204 14.7863C465.931 9.5077 549.191 10.547 632 14.1436"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Part 2：有机蓝色 Blob + 4 张物理惯性战绩大卡 + 3 枚漂浮对话气泡 */}
      <div className="motion-card__cards-area">
        <div className="motion-card__blob">
          <MotionCardBlobSvg className="motion-card__blob-svg" />
        </div>

        <div className="motion-card__cards">
          {sec.cards.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => setSelectedCard(card)}
              className={`motion-card__card motion-card__card--${card.cardIndex}`}
            >
              <div className="motion-card__card-image">
                <img src={card.coverImage} loading="lazy" alt={card.label} className="cover-image" />
                <div className="motion-card__card-overlay">
                  <div className="motion-card__stat-value">{card.value}</div>
                  <div className="motion-card__stat-label">{card.label}</div>
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="motion-card__floating-labels">
          <div className="motion-card__floating-label motion-card__floating-label--pink">
            <p className="motion-card__floating-text">{sec.floatingLabels.pink}</p>
          </div>
          <div className="motion-card__floating-label motion-card__floating-label--orange">
            <p className="motion-card__floating-text">{sec.floatingLabels.orange}</p>
          </div>
          <div className="motion-card__floating-label motion-card__floating-label--red">
            <p className="motion-card__floating-text">{sec.floatingLabels.lime}</p>
          </div>
        </div>
      </div>

      {/* Part 3：底部履历总结 */}
      <div className="motion-card__footer-text">
        <p className="motion-card__description">{sec.description}</p>
      </div>

      {/* 数据溯源弹窗 */}
      {selectedCard && (
        <div
          className="fixed inset-0 z-[10500] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={`数据溯源：${selectedCard.label}`}
          onClick={() => setSelectedCard(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border-2 border-[#1a1a1a] bg-[#f0ebe6] text-[#1a1a1a] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
          >
            <div
              style={{ backgroundColor: selectedCard.accentColor }}
              className="relative p-6 sm:p-8 text-[#1a1a1a] border-b-2 border-[#1a1a1a]"
            >
              <button
                type="button"
                onClick={() => setSelectedCard(null)}
                aria-label="关闭溯源弹窗"
                className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#1a1a1a] text-[#f0ebe6] hover:scale-105 transition cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
              <span className="font-mono-code text-xs font-bold uppercase tracking-widest opacity-80">
                VERIFIED METRIC · 战绩溯源
              </span>
              <div className="mt-2 num-tabular text-5xl sm:text-6xl font-black tracking-tight">
                {selectedCard.value}
              </div>
              <h3 className="mt-1 text-xl font-extrabold">{selectedCard.label}</h3>
            </div>

            <div className="space-y-5 p-6 sm:p-8 text-left">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/15 pb-3">
                <div>
                  <div className="text-xs font-semibold text-black/55">{selectedCard.proof.company}</div>
                  <div className="text-base font-extrabold">{selectedCard.proof.projectName}</div>
                </div>
                <span className="rounded-full bg-[#1a1a1a] px-3 py-1 font-mono-code text-xs font-bold text-[#e6fab9]">
                  {selectedCard.proof.period}
                </span>
              </div>

              <p className="text-sm leading-relaxed text-black/80">{selectedCard.proof.summary}</p>

              <div className="space-y-3 rounded-2xl border border-black/15 bg-white/75 p-5">
                <div className="font-mono-code text-xs font-bold tracking-widest text-black/60">
                  KEY DIMENSIONS · 关键维度拆解
                </div>
                {selectedCard.proof.dimensions.map((dim) => (
                  <div key={dim.label} className="space-y-1">
                    <div className="flex justify-between text-xs sm:text-sm font-bold">
                      <span>{dim.label}</span>
                      <span className="font-mono-code">{dim.value}</span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-black/10">
                      <div
                        style={{ width: `${dim.percent}%`, backgroundColor: selectedCard.accentColor }}
                        className="h-full rounded-full border border-black/15"
                      />
                    </div>
                  </div>
                ))}
              </div>

              {selectedCard.proof.proofImage ? (
                <div className="overflow-hidden rounded-2xl border border-black/15">
                  <img
                    src={selectedCard.proof.proofImage}
                    alt={`${selectedCard.label} 截图`}
                    className="w-full h-auto object-cover"
                  />
                </div>
              ) : (
                <div className="flex items-start gap-2.5 rounded-2xl border border-dashed border-black/30 bg-white/55 p-4 text-xs leading-relaxed text-black/75">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#29725f]" />
                  <div>
                    <p className="font-bold text-[#1a1a1a]">真实履历验证与截图扩展位</p>
                    <p className="mt-1">{selectedCard.proof.verificationNote}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
