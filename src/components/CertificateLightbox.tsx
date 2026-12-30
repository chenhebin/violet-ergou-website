"use client";

import { useEffect, useState } from "react";
import { Award, ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";
import { AwardItem } from "@/data/profile";
import { useAllAwards, useProfile } from "./ProfileContext";
import { setGlobalScrollLocked } from "./SmoothScroll";

interface CertificateLightboxProps {
  awardId: string | null;
  onClose: () => void;
  onSelectAward: (id: string) => void;
}

/**
 * 高清奖状证书 Lightbox 灯箱（适配王静茹 7 项真实荣誉）
 * - 留空 certificateImage 时自动渲染高质感仿真烫金荣誉证书
 * - 填入真实扫描图路径后即自动切换高清原图与缩放查看
 */
export function CertificateLightbox({
  awardId,
  onClose,
  onSelectAward,
}: CertificateLightboxProps) {
  const profile = useProfile();
  const [zoomed, setZoomed] = useState(false);
  const allAwards = useAllAwards();
  const currentIndex = awardId ? allAwards.findIndex((a) => a.id === awardId) : -1;
  const award: AwardItem | null = currentIndex >= 0 ? allAwards[currentIndex] : null;

  useEffect(() => {
    setZoomed(false);
  }, [awardId]);

  useEffect(() => {
    if (!award) return;
    setGlobalScrollLocked(true);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") {
        const prevIdx = (currentIndex - 1 + allAwards.length) % allAwards.length;
        onSelectAward(allAwards[prevIdx].id);
      }
      if (e.key === "ArrowRight") {
        const nextIdx = (currentIndex + 1) % allAwards.length;
        onSelectAward(allAwards[nextIdx].id);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      setGlobalScrollLocked(false);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [award, currentIndex, allAwards, onClose, onSelectAward]);

  if (!award) return null;

  const goPrev = () => {
    const prevIdx = (currentIndex - 1 + allAwards.length) % allAwards.length;
    onSelectAward(allAwards[prevIdx].id);
  };

  const goNext = () => {
    const nextIdx = (currentIndex + 1) % allAwards.length;
    onSelectAward(allAwards[nextIdx].id);
  };

  return (
    <div
      className="fixed inset-0 z-[10550] flex items-center justify-center bg-black/88 p-3 sm:p-6 backdrop-blur-lg"
      role="dialog"
      aria-modal="true"
      aria-label={`荣誉证书：${award.title}`}
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[94vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-[#f0befa]/30 bg-[#121215] text-[#f0ebe6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 顶部工具栏 */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0a0a0a] px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-2">
            <Award className="h-4 w-4 text-[#e6fab9]" />
            <span className="font-mono-code text-xs tracking-[0.14em] text-[#e6fab9]">
              CERTIFICATE · {String(currentIndex + 1).padStart(2, "0")} / {String(allAwards.length).padStart(2, "0")}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs text-white hover:bg-white/20 transition cursor-pointer"
            >
              {zoomed ? <ZoomOut className="h-3.5 w-3.5" /> : <ZoomIn className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">{zoomed ? "还原" : "放大"}</span>
            </button>
            <button
              type="button"
              onClick={goPrev}
              aria-label="上一份奖状"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 hover:bg-white/15 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="下一份奖状"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 hover:bg-white/15 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="关闭奖状灯箱"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 hover:bg-[#f5693c] hover:border-[#f5693c] transition cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* 证书画布 */}
        <div className="overflow-auto p-4 sm:p-8" data-lenis-prevent>
          <div
            className={`mx-auto transition-transform duration-300 origin-top ${
              zoomed ? "scale-[1.22]" : "scale-100"
            }`}
          >
            {award.certificateImage ? (
              <div className="overflow-hidden rounded-xl border border-white/20 bg-black shadow-2xl">
                <img
                  src={award.certificateImage}
                  alt={`${award.title} 扫描件`}
                  className="mx-auto max-h-[65vh] w-auto object-contain"
                />
              </div>
            ) : (
              <div className="relative mx-auto max-w-2xl overflow-hidden rounded-xl bg-[#FAF5E8] p-4 sm:p-7 text-[#1B1711] shadow-2xl">
                <div className="relative border-[3px] border-[#C59B2C] p-1.5 sm:p-2">
                  <div className="relative border border-[#C59B2C]/70 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.14),transparent_65%)] px-5 py-7 sm:px-10 sm:py-10">
                    <span className="absolute left-2 top-2 h-5 w-5 border-l-2 border-t-2 border-[#B3871D]" />
                    <span className="absolute right-2 top-2 h-5 w-5 border-r-2 border-t-2 border-[#B3871D]" />
                    <span className="absolute bottom-2 left-2 h-5 w-5 border-b-2 border-l-2 border-[#B3871D]" />
                    <span className="absolute bottom-2 right-2 h-5 w-5 border-b-2 border-r-2 border-[#B3871D]" />

                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono-code text-[10px] sm:text-[11px] text-[#6B5B3E]">
                      <span>NO. {award.certificateNo}</span>
                      <span className="rounded-full border border-[#C59B2C]/60 bg-[#D4AF37]/15 px-2.5 py-0.5 font-semibold text-[#7A5B10]">
                        {award.level}
                      </span>
                    </div>

                    <div className="mt-5 text-center">
                      <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#C59B2C] bg-[#1A1712] text-[#D4AF37]">
                        <Award className="h-6 w-6" />
                      </div>
                      <h3 className="mt-3 text-3xl sm:text-4xl font-bold tracking-[0.26em] text-[#1A1610]">
                        荣誉证书
                      </h3>
                      <p className="mt-1 font-mono-code text-[10px] tracking-[0.28em] text-[#8A6D29]">
                        CERTIFICATE OF HONOR
                      </p>
                    </div>

                    <div className="my-5 flex justify-center">
                      <span className="inline-flex items-center gap-2 rounded-full bg-[#a0325a] px-5 py-1.5 text-sm sm:text-base font-black tracking-wider text-[#FAF5E8] shadow-md">
                        ★ {award.rank} ★
                      </span>
                    </div>

                    <div className="space-y-3 text-center">
                      <p className="text-xs sm:text-sm text-[#4A3F2F]">
                        兹授予{" "}
                        <span className="mx-1 border-b-2 border-[#C59B2C] px-2 text-base sm:text-lg font-black text-[#1A1610]">
                          {profile.identity.nameZh}
                        </span>{" "}
                        同志
                      </p>
                      <p className="text-sm sm:text-base font-extrabold text-[#1A1610]">
                        在「{award.title}」评选中
                      </p>
                      <p className="text-xs sm:text-sm text-[#4A3F2F]">
                        凭借 <span className="font-bold text-[#a0325a]">{award.project}</span> 荣获上述荣誉。
                      </p>
                      <p className="mx-auto max-w-lg pt-1 text-xs leading-relaxed text-[#5C4E3A]">
                        {award.description}
                      </p>
                    </div>

                    <div className="mt-8 flex flex-col items-end justify-between gap-4 border-t border-[#C59B2C]/35 pt-5 sm:flex-row sm:items-end">
                      <div className="text-left font-mono-code text-[10px] text-[#7A6A4E]">
                        <div>仿真证书展示（真实奖项）</div>
                        <div>填入 certificateImage 即切换奖状扫描图</div>
                      </div>

                      <div className="relative pr-2 text-right">
                        <svg
                          viewBox="0 0 110 110"
                          className="pointer-events-none absolute -left-14 -top-8 h-24 w-24 rotate-[-14deg] opacity-80"
                          aria-hidden="true"
                        >
                          <circle cx="55" cy="55" r="46" fill="none" stroke="#C82832" strokeWidth="3.2" />
                          <circle cx="55" cy="55" r="40" fill="none" stroke="#C82832" strokeWidth="1.2" strokeDasharray="3 2" />
                          <path
                            d="M55 34L58.5 44.5L69.5 44.5L60.5 51L64 61.5L55 55L46 61.5L49.5 51L40.5 44.5L51.5 44.5Z"
                            fill="#C82832"
                          />
                          <text x="55" y="79" textAnchor="middle" fill="#C82832" fontSize="9.5" fontWeight="800">
                            荣誉认证章
                          </text>
                        </svg>
                        <p className="relative text-xs sm:text-sm font-bold text-[#1A1610]">
                          {award.issuer}
                        </p>
                        <p className="relative mt-0.5 font-mono-code text-xs text-[#6B5B3E]">
                          {award.year} 年度颁发
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#0a0a0a] px-5 py-3 text-xs text-white/65">
          <span>
            获奖人：<strong className="text-white">{profile.identity.nameZh}</strong> · {award.issuer}
          </span>
          <span className="font-mono-code text-[11px] text-[#e6fab9]">
            ← / → 切换证书 · ESC 关闭
          </span>
        </div>
      </div>
    </div>
  );
}
