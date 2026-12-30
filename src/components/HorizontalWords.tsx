"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PlayfulSticker } from "./BrandArt";
import { useProfile } from "./ProfileContext";

gsap.registerPlugin(ScrollTrigger);

/**
 * 模块 2：1:1 复刻原站 HorizontalWords
 * - 进视口即启动横向位移（`start: "top bottom"`）并在触顶时钉屏（`pin: true`）
 * - 逐字随机弹性跳入（`yPercent ±250%`, `rotation ±30deg`, `ease: "elastic.out(1.2, 1)"`）
 * - 3 枚原创贴纸弹性弹出 + 2 组手绘箭头路径随滚动描边绘制
 */
export function HorizontalWords() {
  const profile = useProfile();
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const container = sectionRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      const textRef = container.querySelector<HTMLElement>(".horizontal-words__relative");
      if (!textRef) return;

      const letters = container.querySelectorAll<HTMLElement>(".letter");
      const stickers = container.querySelectorAll<HTMLElement>(
        ".horizontal-words__sticker-watch, .horizontal-words__sticker-cursor, .horizontal-words__sticker-phone"
      );
      const arrows = container.querySelectorAll<SVGPathElement>(
        ".horizontal-words__arrow-svg path, .horizontal-words__arrow-end-svg path"
      );

      const entranceDistance = window.innerHeight;
      const pinnedDistance = window.innerWidth < 768 ? 1700 : 2500;

      const scrollTween = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top bottom",
          end: () => `+=${entranceDistance + pinnedDistance}`,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      scrollTween
        .fromTo(
          textRef,
          { x: () => window.innerWidth },
          {
            x: () => window.innerWidth * 0.45,
            ease: "none",
            duration: entranceDistance,
          }
        )
        .to(textRef, {
          x: () => -(textRef.scrollWidth - window.innerWidth * 0.52),
          ease: "none",
          duration: pinnedDistance,
        });

      ScrollTrigger.create({
        trigger: container,
        start: "top top",
        end: () => `+=${pinnedDistance}`,
        pin: true,
        pinSpacing: true,
        invalidateOnRefresh: true,
      });

      // 逐字随机弹性跳动
      letters.forEach((letter, idx) => {
        const yRand = ((((idx * 73) % 100) / 100) - 0.5) * 420;
        const rotRand = ((((idx * 41) % 100) / 100) - 0.5) * 56;
        gsap.from(letter, {
          yPercent: yRand,
          rotation: rotRand,
          ease: "elastic.out(1.2, 1)",
          scrollTrigger: {
            trigger: letter,
            containerAnimation: scrollTween,
            start: "left 92%",
            end: "left 52%",
            scrub: 0.5,
          },
        });
      });

      // 3 枚原创贴纸弹性弹出
      stickers.forEach((sticker, idx) => {
        const yRand = idx % 2 === 0 ? -180 : 180;
        const rotRand = idx % 2 === 0 ? -28 : 28;
        gsap.from(sticker, {
          scale: 0,
          yPercent: yRand,
          rotation: rotRand,
          ease: "elastic.out(1.2, 1)",
          scrollTrigger: {
            trigger: sticker,
            containerAnimation: scrollTween,
            start: "left 92%",
            end: "left 52%",
            scrub: 0.5,
          },
        });
      });

      // 手绘箭头随横滚逐段描边绘制
      arrows.forEach((arrowPath) => {
        if (arrowPath.getTotalLength) {
          const pathLen = arrowPath.getTotalLength();
          gsap.set(arrowPath, { strokeDasharray: pathLen, strokeDashoffset: pathLen });
          gsap.to(arrowPath, {
            strokeDashoffset: 0,
            duration: 1,
            scrollTrigger: {
              trigger: arrowPath.parentElement as Element,
              containerAnimation: scrollTween,
              start: "left 92%",
              end: "left 52%",
              scrub: 0.5,
            },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const chars = Array.from(profile.horizontalWords.headline);

  return (
    <section ref={sectionRef} className="horizontal-words-section content-section" aria-label="核心成绩高光宣言">
      <div className="horizontal-words__relative">
        <div className="horizontal-words__sticker-svg">
          {/* 顶部手绘卷曲箭头 */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="100%"
            viewBox="0 0 386 127"
            fill="none"
            className="horizontal-words__arrow-svg"
            aria-hidden="true"
          >
            <path
              d="M2 123C9 35.9999 84.5 17 124 25.9999C217.764 47.3635 207 115 177.5 123C105.777 142.45 110.737 1.99991 232.5 2C310.5 2.00006 366.5 79 376 118L356.5 105.5"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M2 123C9 35.9999 84.5 17 124 25.9999C217.764 47.3635 207 115 177.5 123C105.777 142.45 110.737 1.99991 232.5 2C310.5 2.00006 366.5 79 376 118L384 97"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {/* 3 枚原创编导/剪辑贴纸 */}
          <div className="horizontal-words__sticker-watch">
            <PlayfulSticker name="clapper" className="w-full h-auto" />
          </div>
          <div className="horizontal-words__sticker-cursor">
            <PlayfulSticker name="scissors" className="w-full h-auto" />
          </div>
          <div className="horizontal-words__sticker-phone">
            <PlayfulSticker name="phone" className="w-full h-auto" />
          </div>

          {/* 尾部弧线箭头 */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="100%"
            viewBox="0 0 140 127"
            fill="none"
            className="horizontal-words__arrow-end-svg"
            aria-hidden="true"
          >
            <path
              d="M2.03125 2.42188C100.469 2.42188 130.156 52.4219 118.437 125.078L99.6875 107.891"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M2.03125 2.42188C100.469 2.42188 130.156 52.4219 118.438 125.078L137.969 110.234"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {/* 巨型 9vw 逐字弹跳大字 */}
          <h2 className="display horizontal-words__h2" aria-label={profile.horizontalWords.headline}>
            {chars.map((ch, idx) =>
              ch === " " ? (
                " "
              ) : (
                <span
                  key={idx}
                  className="letter"
                  aria-hidden="true"
                  style={{ position: "relative", display: "inline-block" }}
                >
                  {ch}
                </span>
              )
            )}
          </h2>
        </div>
      </div>

      {/* 底部居中总结文案 */}
      <div className="horizontal-words__bottom-text">
        <div className="horizontal-words__bottom-text-l">
          {profile.horizontalWords.bottomLines.map((line, i) => (
            <React.Fragment key={line}>
              {i === 1 ? <em>{line}</em> : line}
              {i < profile.horizontalWords.bottomLines.length - 1 && <br />}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
