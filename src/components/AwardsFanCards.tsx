"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PlayfulSticker } from "./BrandArt";
import { useProfile } from "./ProfileContext";

gsap.registerPlugin(ScrollTrigger);

interface AwardsFanCardsProps {
  onOpenCertificate: (awardId: string) => void;
}

/**
 * 模块 5：1:1 复刻原站 5 张彩色扇形叠卡（ServiceCards.jsx + cards.css）
 * - 桌面端（> 1348px）：完全保留原站 5 色倾斜扇卡（绿/浅蓝/橙/酒红/粉）与精确三角函数 `elastic.out(1, 0.5)` 水平散开动效
 * - 移动端（<= 768px）：完全保留原站 GSAP ScrollTrigger 钉屏纵向堆叠逐张滑入动效
 * - 卡片内带「奖状」标签的真实荣誉条目支持直接点击弹出高清奖状灯箱
 */
export function AwardsFanCards({ onOpenCertificate }: AwardsFanCardsProps) {
  const profile = useProfile();
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = wrapperRef.current;
    if (!root) return;

    const cleanups: (() => void)[] = [];

    const ctx = gsap.context(() => {
      // 标题手绘双线下划线随滚动绘制
      gsap.to(".title-underline-svg path", {
        strokeDashoffset: 0,
        duration: 1.2,
        ease: "power3.out",
        stagger: 0.3,
        scrollTrigger: {
          trigger: ".service-cards-wrapper",
          start: "top 72%",
          toggleActions: "play none none reverse",
        },
      });

      const cards = gsap.utils.toArray<HTMLElement>(".card");
      if (!cards.length) return;

      const originalData = [
        { rotation: 4 },
        { rotation: -5 },
        { rotation: 5 },
        { rotation: -8 },
        { rotation: 5 },
      ];

      const isMobile = window.matchMedia("(max-width: 768px)").matches;
      const isDesktopFan = window.matchMedia("(min-width: 1349px)").matches;

      if (isDesktopFan) {
        cards.forEach((card, index) => {
          const onEnter = () => {
            const hoverGap = 110;
            const clusterGap = 148;
            const cardWidth = 320;
            const hoveredLeft = cards[index].offsetLeft;
            const leftCards: { card: HTMLElement; index: number }[] = [];
            const rightCards: { card: HTMLElement; index: number }[] = [];

            cards.forEach((otherCard, otherIndex) => {
              if (otherIndex < index) leftCards.push({ card: otherCard, index: otherIndex });
              else if (otherIndex > index) rightCards.push({ card: otherCard, index: otherIndex });
            });

            const currentTop = cards[index].offsetTop;
            const moveY = 45 - currentTop;

            gsap.to(cards[index], {
              x: 0,
              y: moveY,
              rotation: 0,
              scale: 1.07,
              zIndex: 30,
              duration: 0.85,
              ease: "elastic.out(1, 0.5)",
              overwrite: true,
            });

            if (rightCards.length) {
              const clusterStart = hoveredLeft + cardWidth + hoverGap;
              rightCards.forEach((item, i) => {
                const targetAbsLeft = clusterStart + i * clusterGap;
                const targetX = Math.max(targetAbsLeft - item.card.offsetLeft, 10);
                const angleRad = originalData[item.index].rotation * (Math.PI / 180);
                const targetY = targetX * Math.tan(angleRad);
                gsap.to(item.card, {
                  x: targetX,
                  y: targetY,
                  rotation: originalData[item.index].rotation,
                  scale: 1,
                  zIndex: item.index + 1,
                  duration: 0.95,
                  ease: "elastic.out(1, 0.5)",
                  overwrite: true,
                });
              });
            }

            if (leftCards.length) {
              leftCards.reverse();
              const clusterStart = hoveredLeft - hoverGap - cardWidth;
              leftCards.forEach((item, i) => {
                const targetAbsLeft = clusterStart - i * clusterGap;
                const targetX = Math.min(targetAbsLeft - item.card.offsetLeft, -10);
                const angleRad = originalData[item.index].rotation * (Math.PI / 180);
                const targetY = targetX * Math.tan(angleRad);
                gsap.to(item.card, {
                  x: targetX,
                  y: targetY,
                  rotation: originalData[item.index].rotation,
                  scale: 1,
                  zIndex: item.index + 1,
                  duration: 0.95,
                  ease: "elastic.out(1, 0.5)",
                  overwrite: true,
                });
              });
            }
          };

          const onLeave = () => {
            cards.forEach((c, i) => {
              gsap.to(c, {
                x: 0,
                y: 0,
                scale: 1,
                rotation: originalData[i].rotation,
                duration: 0.95,
                ease: "elastic.out(1, 0.5)",
                overwrite: true,
                zIndex: i + 1,
                delay: 0.06,
              });
            });
          };

          card.addEventListener("mouseenter", onEnter);
          card.addEventListener("mouseleave", onLeave);
          cleanups.push(() => {
            card.removeEventListener("mouseenter", onEnter);
            card.removeEventListener("mouseleave", onLeave);
          });
        });
      } else if (isMobile) {
        // 1:1 原站移动端钉屏叠卡滚动依次滑入
        const cardsWrapper = root.querySelector<HTMLElement>(".cards-wrapper");
        if (!cardsWrapper) return;
        const scrollPerCard = window.innerHeight * 0.72;
        const navH = 74;
        const mobileRotations = [-4, 3, -5, 4, -2];

        cards.forEach((card, i) => {
          gsap.set(card, {
            position: "absolute",
            left: "50%",
            top: "0",
            xPercent: -50,
            y: i === 0 ? 0 : window.innerHeight * 1.05,
            rotation: mobileRotations[i % mobileRotations.length],
            zIndex: i + 1,
            transformOrigin: "center center",
          });
        });

        const wrapperH = window.innerHeight * 0.65 + scrollPerCard * (cards.length - 1);
        gsap.set(cardsWrapper, { height: wrapperH });

        ScrollTrigger.create({
          trigger: cardsWrapper,
          start: `top ${navH}px`,
          end: `+=${scrollPerCard * (cards.length - 1)}`,
          pin: true,
          pinSpacing: true,
          id: "mobile-cards-pin",
        });

        cards.forEach((card, i) => {
          if (i === 0) return;
          gsap.fromTo(
            card,
            { y: window.innerHeight * 1.05 },
            {
              y: 0,
              ease: "power3.out",
              scrollTrigger: {
                trigger: cardsWrapper,
                start: `top+=${(i - 1) * scrollPerCard} ${navH}px`,
                end: `top+=${i * scrollPerCard} ${navH}px`,
                scrub: 0.4,
              },
            }
          );
        });
      }
    }, root);

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, []);

  const sec = profile.serviceCardsSection;

  return (
    <div ref={wrapperRef} id="cards-section">
      {/* 标题 + 2 笔手绘下划线 */}
      <div className="title-container">
        <h2 className="main-title">
          {sec.titlePrefix}
          <span className="italic-text">{sec.titleItalic}</span>
        </h2>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="170"
          viewBox="0 0 159 17"
          fill="none"
          className="title-underline-svg"
          aria-hidden="true"
        >
          <path
            d="M1 12.1515C53.0771 5.7187 105.529 2.30552 158 1.93652"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M30.2672 15.9461C64.1899 12.8158 98.2663 11.3583 132.33 11.5735"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <p className="section-subhint">{sec.hint}</p>
      </div>

      {/* 5 张彩色扇形档案卡 */}
      <div className="cards-wrapper" id="cards-wrapper">
        {sec.cards.map((card) => (
          <div key={card.color} className={`card card-${card.color}`}>
            <div className={`card-sticker sticker-${card.sticker}`}>
              <PlayfulSticker name={card.sticker} className="w-full h-auto" />
            </div>

            <h3 className="card-title">{card.title}</h3>
            <div className="card-subtitle">{card.subtitle}</div>

            <svg width="100%" height="10" className="card-divider-svg" aria-hidden="true">
              <use href="#card-divider" />
            </svg>

            <ul className="card-list">
              {card.items.map((item) => (
                <li key={item.text}>
                  {item.awardId ? (
                    <button
                      type="button"
                      className="card-award-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenCertificate(item.awardId!);
                      }}
                    >
                      <span className="flex items-start gap-2">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="13"
                          height="16"
                          className="services-card__bullet-svg"
                          aria-hidden="true"
                        >
                          <use href="#bullet-icon" />
                        </svg>
                        <span>{item.text}</span>
                      </span>
                      <span className="card-award-tag">奖状</span>
                    </button>
                  ) : (
                    <>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="13"
                        height="16"
                        className="services-card__bullet-svg"
                        aria-hidden="true"
                      >
                        <use href="#bullet-icon" />
                      </svg>
                      <span>{item.text}</span>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
