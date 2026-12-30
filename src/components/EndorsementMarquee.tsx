"use client";

import { useEffect, useMemo, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MARQUEE_COLORS, MarqueeTile } from "@/data/profile";
import { MarqueeBlobSvg, PlayfulSticker } from "./BrandArt";
import { useProfile } from "./ProfileContext";

gsap.registerPlugin(ScrollTrigger);

interface TileWithColor {
  tile: MarqueeTile;
  color: string;
}

const LIGHT_BG_COLORS = new Set([
  "var(--color-lightblue)",
  "var(--color-lightgreen)",
  "var(--color-pink)",
  "var(--color-orange)",
]);

/**
 * 1:1 复刻原站相邻不重复 + 循环接缝不重复排布算法
 */
function buildNonRepeatingColumn(items: MarqueeTile[], shift: number): TileWithColor[] {
  const ordered = items.map((_, i) => items[(i + shift) % items.length]);
  const assignedColors: string[] = [];

  for (let i = 0; i < ordered.length; i++) {
    const prev = i > 0 ? assignedColors[i - 1] : null;
    const seam = i === ordered.length - 1 ? assignedColors[0] : null;
    const candidates = MARQUEE_COLORS.filter((c) => c !== prev && c !== seam);
    const pool = candidates.length > 0 ? candidates : MARQUEE_COLORS.filter((c) => c !== prev);
    assignedColors.push(pool[(i * 3 + shift) % pool.length]);
  }

  return ordered.map((tile, i) => ({ tile, color: assignedColors[i] }));
}

/**
 * 模块 6：1:1 复刻原站 DoubleMarquee（左侧巨字+有机Blob+贴纸+描边箭头 / 右侧双列纵向反向跑马灯）
 * - 移动端自动切换为 2 行横向丝滑滑动墙
 */
export function EndorsementMarquee() {
  const profile = useProfile();
  const [isMobile, setIsMobile] = useState(false);

  const columns = useMemo(() => {
    const col1 = buildNonRepeatingColumn(profile.doubleMarquee.tiles, 0);
    const col2 = buildNonRepeatingColumn(profile.doubleMarquee.tiles, 5);
    return [col1, col2];
  }, [profile.doubleMarquee.tiles]);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);

    gsap.set(".marquee-left .marquee-svg-item:nth-child(2) path", { strokeDashoffset: 1000 });

    const marqueeTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".Double-marquee",
        start: "top 72%",
        toggleActions: "play none none reverse",
      },
    });

    marqueeTl
      .to(".marquee-underline", { scaleX: 1, opacity: 1, duration: 1, ease: "power2.out" })
      .to(
        ".marquee-left .marquee-svg-item:nth-child(1)",
        { scale: 1, opacity: 1, rotation: -10, duration: 0.65, ease: "back.out(1.7)" },
        "-=0.5"
      )
      .to(
        ".marquee-left .marquee-svg-item:nth-child(2) path",
        { strokeDashoffset: 0, duration: 1.5, ease: "power2.out" },
        "-=0.3"
      );

    return () => {
      mq.removeEventListener("change", sync);
      marqueeTl.scrollTrigger?.kill();
      marqueeTl.kill();
    };
  }, []);

  return (
    <>
      {/* 左侧：超大标题 + 有机 Blob + 贴纸 + 卷曲手绘箭头 */}
      <div className="marquee-left">
        <div className="marquee-text-container">
          <h2>
            {profile.doubleMarquee.titleLine1}
            <br />
            {profile.doubleMarquee.titleLine2Prefix}
            <span className="text-with">{profile.doubleMarquee.titleLine2Italic}</span>
          </h2>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="marquee-underline"
            viewBox="0 0 132 5"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M1 2.08377C44.3458 3.90451 87.9791 5.71442 131 1"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div className="marquee-blob-container">
          <MarqueeBlobSvg className="marquee-blob" />
          <div className="marquee-svg-container">
            <div className="marquee-svg-item">
              <PlayfulSticker name="trophy" className="w-full h-auto" />
            </div>
            <div className="marquee-svg-item">
              <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 386 127" fill="none" aria-hidden="true">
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
            </div>
          </div>
        </div>
      </div>

      {/* 右侧：双列纵向反向无缝滚动彩色卡片墙 */}
      <div className="marquee-right">
        {columns.map((colItems, colIdx) => {
          const trackItems = isMobile ? colItems : [...colItems, ...colItems];
          return (
            <div key={colIdx} className="marquee-column">
              <div className="marquee-track">
                {trackItems.map((entry, i) => {
                  const isLight = LIGHT_BG_COLORS.has(entry.color);
                  return (
                    <div
                      key={`${colIdx}-${entry.tile.id}-${i}`}
                      className="marquee-item"
                      style={{
                        backgroundColor: entry.color,
                        color: isLight ? "var(--color-dark)" : "var(--color-white)",
                      }}
                    >
                      <span className="marquee-tile__tag">{entry.tile.tag}</span>
                      <div className="marquee-tile__title">{entry.tile.title}</div>
                      <div className="marquee-tile__sub">{entry.tile.subtitle}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
