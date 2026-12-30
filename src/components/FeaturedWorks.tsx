"use client";

import { useEffect, useState } from "react";
import { Award, CheckCircle2, ExternalLink, Play, Trophy, X } from "lucide-react";
import { FeaturedWork, WorkCategory } from "@/data/profile";
import { useAllAwards, useProfile } from "./ProfileContext";
import { setGlobalScrollLocked } from "./SmoothScroll";

interface FeaturedWorksProps {
  externalSelectedWorkId: string | null;
  onClearExternalWork: () => void;
  onOpenCertificate: (awardId: string) => void;
}

const CATEGORIES: ("全部" | WorkCategory)[] = ["全部", "带货爆款", "艺人短片", "商业摄影", "视觉后期"];

/**
 * 模块 4：Showreel 深色电影分节（#0a0a0a）—— 王静茹代表作品与实战案例复盘
 * - 完美衔接原站 `#showreel-section` 的深色电影分节节奏，触发 Navbar 自动翻白
 * - 支持分类筛选 & 点击弹出完整案例复盘弹窗（关联奖状可直达奖状灯箱）
 */
export function FeaturedWorks({
  externalSelectedWorkId,
  onClearExternalWork,
  onOpenCertificate,
}: FeaturedWorksProps) {
  const profile = useProfile();
  const [activeCategory, setActiveCategory] = useState<"全部" | WorkCategory>("全部");
  const [selectedWork, setSelectedWork] = useState<FeaturedWork | null>(null);

  const allAwards = useAllAwards();

  useEffect(() => {
    if (!externalSelectedWorkId) return;
    const match = profile.worksSection.works.find((w) => w.id === externalSelectedWorkId);
    if (match) setSelectedWork(match);
    onClearExternalWork();
  }, [externalSelectedWorkId, onClearExternalWork, profile.worksSection.works]);

  useEffect(() => {
    if (!selectedWork) return;
    setGlobalScrollLocked(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedWork(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      setGlobalScrollLocked(false);
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedWork]);

  const filteredWorks =
    activeCategory === "全部"
      ? profile.worksSection.works
      : profile.worksSection.works.filter((w) => w.category === activeCategory);

  const linkedAwards = selectedWork
    ? allAwards.filter((a) => selectedWork.linkedAwardIds.includes(a.id))
    : [];

  return (
    <section className="showreel-section" id="showreel-section">
      <div className="showreel__inner">
        <div className="showreel__header">
          <div>
            <span className="showreel__eyebrow">{profile.worksSection.eyebrow}</span>
            <h2 className="showreel__title">
              {profile.worksSection.titlePrefix}
              <em>{profile.worksSection.titleItalic}</em>
            </h2>
            <p className="showreel__subtitle">{profile.worksSection.subtitle}</p>
          </div>

          <div className="showreel__filters">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`showreel__filter-btn ${activeCategory === cat ? "is-active" : ""}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="showreel__grid">
          {filteredWorks.map((work) => (
            <article
              key={work.id}
              onClick={() => setSelectedWork(work)}
              className="showreel-card"
            >
              <div className="showreel-card__media">
                <img src={work.coverImage} alt={work.title} loading="lazy" />
                <div className="showreel-card__scrim" />
                <div className="showreel-card__badges">
                  <div className="flex flex-wrap gap-1.5">
                    {work.badges.map((b) => (
                      <span key={b.text} className={`showreel-pill showreel-pill--${b.tone}`}>
                        {b.text}
                      </span>
                    ))}
                  </div>
                  <span className="rounded-full bg-black/65 px-2.5 py-1 font-mono-code text-[11px] text-white/85">
                    {work.duration}
                  </span>
                </div>
              </div>

              <div className="showreel-card__body">
                <div>
                  <div className="mb-1.5 font-mono-code text-[11px] text-[#f0befa]">
                    {work.companyTag} · {work.role} · {work.year}
                  </div>
                  <h3 className="showreel-card__title">{work.title}</h3>
                  <p className="showreel-card__desc">{work.oneLiner}</p>
                </div>

                <div className="showreel-card__metrics">
                  {work.metrics.slice(0, 2).map((m) => (
                    <div key={m.label}>
                      <div className="showreel-card__metric-val">{m.value}</div>
                      <div className="showreel-card__metric-lbl">{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* 作品案例复盘详情弹窗 */}
      {selectedWork && (
        <div
          className="fixed inset-0 z-[10500] flex items-center justify-center bg-black/82 p-3 sm:p-6 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={`案例复盘：${selectedWork.title}`}
          onClick={() => setSelectedWork(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#121215] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-[#0a0a0a] px-5 py-3.5 sm:px-6">
              <div className="font-mono-code text-xs text-[#e6fab9]">
                CASE {selectedWork.index} · {selectedWork.companyTag} · {selectedWork.year}
              </div>
              <button
                type="button"
                onClick={() => setSelectedWork(null)}
                aria-label="关闭作品详情"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white/80 hover:bg-[#f5693c] hover:border-[#f5693c] transition cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="overflow-y-auto" data-lenis-prevent>
              <div className="relative aspect-video w-full overflow-hidden bg-black">
                {selectedWork.videoUrl ? (
                  <video
                    src={selectedWork.videoUrl}
                    poster={selectedWork.coverImage}
                    controls
                    playsInline
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <>
                    <img
                      src={selectedWork.coverImage}
                      alt={selectedWork.title}
                      className="h-full w-full object-cover brightness-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                    <div className="absolute inset-x-5 bottom-5 flex flex-wrap items-end justify-between gap-4 sm:inset-x-8 sm:bottom-6">
                      <div>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f5693c] px-3 py-1 text-xs font-extrabold text-[#1a1a1a]">
                          <Play className="h-3 w-3 fill-current" />
                          成片槽位（支持挂载本地 MP4 或抖音/新片场链接）
                        </span>
                        <h3 className="mt-2.5 text-2xl sm:text-4xl font-black text-white">
                          {selectedWork.title}
                        </h3>
                        <p className="mt-1 font-mono-code text-xs text-white/70">
                          {selectedWork.role} · {selectedWork.companyTag}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {selectedWork.externalLinks.map((lnk) => (
                          <a
                            key={lnk.label}
                            href={lnk.url}
                            onClick={(e) => {
                              if (lnk.url.startsWith("#")) e.preventDefault();
                            }}
                            target={lnk.url.startsWith("http") ? "_blank" : undefined}
                            rel={lnk.url.startsWith("http") ? "noopener noreferrer" : undefined}
                            className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-black/70 px-4 py-2 text-xs font-bold text-white hover:border-[#e6fab9] hover:text-[#e6fab9]"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            {lnk.label}
                          </a>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>

              <div className="space-y-6 p-5 sm:p-8 text-left">
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {selectedWork.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-2xl border border-white/10 bg-[#0a0a0a] p-4"
                    >
                      <div className="num-tabular text-2xl font-black text-[#e6fab9]">{m.value}</div>
                      <div className="mt-1 text-xs text-white/60">{m.label}</div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-[#1a1a1f] p-5">
                    <div className="font-mono-code text-xs font-bold text-[#f0befa]">
                      RESPONSIBILITIES · 核心职责
                    </div>
                    <ul className="mt-3.5 space-y-2.5">
                      {selectedWork.responsibilities.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-white/85">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#e6fab9]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-[#1a1a1f] p-5">
                    <div className="font-mono-code text-xs font-bold text-[#f0befa]">
                      INSIGHTS · 编导 / 剪辑思路复盘
                    </div>
                    <blockquote className="mt-3.5 border-l-2 border-[#e6fab9] pl-4 text-sm leading-relaxed text-white/85">
                      “{selectedWork.directorNote}”
                    </blockquote>
                  </div>
                </div>

                {linkedAwards.length > 0 && (
                  <div className="rounded-2xl border border-[#f0befa]/30 bg-[#f0befa]/10 p-5">
                    <div className="flex items-center gap-2 font-mono-code text-xs font-bold text-[#f0befa]">
                      <Award className="h-4 w-4" />
                      关联荣誉（点击查看高清奖状证书）
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {linkedAwards.map((aw) => (
                        <button
                          key={aw.id}
                          type="button"
                          onClick={() => {
                            setSelectedWork(null);
                            onOpenCertificate(aw.id);
                          }}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#e6fab9] px-3.5 py-2 text-xs font-extrabold text-[#1a1a1a] hover:bg-[#f0befa] transition cursor-pointer"
                        >
                          <Trophy className="h-3.5 w-3.5" />
                          <span>
                            {aw.rank} · {aw.title}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
