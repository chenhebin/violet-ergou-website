"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { PhotoItem } from "@/data/profile";
import { useProfile } from "./ProfileContext";
import { setGlobalScrollLocked } from "./SmoothScroll";

/**
 * 模块 7：15% 克制副线摄影彩蛋区（无缝融入 #f0ebe6 暖纸画布）
 * - 呼应王静茹「全国青年摄影大赛优秀奖」与「多彩漳科一等奖」摄影功底
 * - 点击任意胶片帧打开全屏 Lightbox 浏览（支持键盘 ←/→/ESC）
 */
export function PhotographyArchive() {
  const profile = useProfile();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const photos = profile.photographySection.photos;
  const activePhoto: PhotoItem | null = activeIdx !== null ? photos[activeIdx] : null;

  useEffect(() => {
    if (activeIdx === null) return;
    setGlobalScrollLocked(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIdx(null);
      if (e.key === "ArrowLeft") {
        setActiveIdx((prev) => (prev === null ? null : (prev - 1 + photos.length) % photos.length));
      }
      if (e.key === "ArrowRight") {
        setActiveIdx((prev) => (prev === null ? null : (prev + 1) % photos.length));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      setGlobalScrollLocked(false);
      window.removeEventListener("keydown", onKey);
    };
  }, [activeIdx, photos.length]);

  const scrollTrack = (dir: -1 | 1) => {
    trackRef.current?.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  return (
    <section id="photography" className="photo-archive-section" aria-label="摄影副线作品精选">
      <div className="photo-archive__inner">
        <div className="photo-archive__header">
          <div>
            <span className="photo-archive__eyebrow">{profile.photographySection.eyebrow}</span>
            <h2 className="photo-archive__title">
              {profile.photographySection.titlePrefix}
              <em>{profile.photographySection.titleItalic}</em>
            </h2>
            <p className="photo-archive__sub">{profile.photographySection.subtitle}</p>
          </div>

          <div className="photo-archive__nav">
            <button
              type="button"
              className="photo-archive__nav-btn"
              onClick={() => scrollTrack(-1)}
              aria-label="向左滚动摄影卷"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              className="photo-archive__nav-btn"
              onClick={() => scrollTrack(1)}
              aria-label="向右滚动摄影卷"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="photo-strip-shell">
          <div className="mb-3 flex items-center justify-between px-1 font-mono-code text-[10px] tracking-[0.18em] text-[#e6fab9]/80">
            <span>CONTACT SHEET 35MM · CLICK TO ZOOM</span>
            <span className="text-white/45">{photos.length} FRAMES</span>
          </div>

          <div ref={trackRef} className="photo-strip-track">
            {photos.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className="photo-frame-card"
              >
                <div className="photo-frame-card__img-wrap">
                  <img src={p.image} alt={p.title} loading="lazy" />
                  <span className="photo-frame-card__no">{p.frameNo}</span>
                </div>
                <div className="photo-frame-card__meta">
                  <div className="photo-frame-card__title">{p.title}</div>
                  <div className="photo-frame-card__exif">{p.exif}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 摄影全屏灯箱 */}
      {activePhoto && activeIdx !== null && (
        <div
          className="fixed inset-0 z-[10500] flex items-center justify-center bg-black/90 p-3 sm:p-6 backdrop-blur-lg"
          role="dialog"
          aria-modal="true"
          aria-label={`摄影大图：${activePhoto.title}`}
          onClick={() => setActiveIdx(null)}
        >
          <div
            className="relative flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#101013] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-6">
              <div className="flex items-center gap-2 font-mono-code text-xs">
                <span className="rounded bg-[#e6fab9] px-2 py-0.5 font-bold text-[#1a1a1a]">
                  {activePhoto.frameNo}
                </span>
                <span className="font-bold">{activePhoto.title}</span>
                <span className="hidden sm:inline text-white/50">· {activePhoto.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveIdx((activeIdx - 1 + photos.length) % photos.length)}
                  aria-label="上一张"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 hover:bg-white/15 cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIdx((activeIdx + 1) % photos.length)}
                  aria-label="下一张"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 hover:bg-white/15 cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIdx(null)}
                  aria-label="关闭灯箱"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 hover:bg-[#f5693c] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex flex-1 items-center justify-center overflow-hidden bg-black p-3 sm:p-6">
              <img
                src={activePhoto.image}
                alt={activePhoto.title}
                className="max-h-[68vh] w-auto max-w-full rounded-lg object-contain"
              />
            </div>

            <div className="flex flex-col justify-between gap-2 border-t border-white/10 bg-[#0a0a0a] px-5 py-4 sm:flex-row sm:items-center sm:px-6">
              <p className="text-xs sm:text-sm text-white/80">{activePhoto.filmNote}</p>
              <span className="shrink-0 font-mono-code text-xs text-[#e6fab9]">
                {activePhoto.camera} · {activePhoto.exif}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
