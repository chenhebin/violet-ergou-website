"use client";

import { useEffect } from "react";
import { Award, Briefcase, Download, GraduationCap, Mail, Phone, Printer, Sparkles, X } from "lucide-react";
import { useProfile } from "./ProfileContext";
import { setGlobalScrollLocked } from "./SmoothScroll";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

/**
 * 王静茹完整中文 A4 打印友好简历预览弹窗
 * - 一键下载 public/resume-demo.pdf
 * - 一键调用 window.print() 另存为高清中文 A4 PDF
 */
export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const profile = useProfile();

  useEffect(() => {
    if (!open) return;
    setGlobalScrollLocked(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      setGlobalScrollLocked(false);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const edu = profile.identity.education;

  return (
    <div
      className="fixed inset-0 z-[10500] flex items-center justify-center bg-black/80 p-3 sm:p-6 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="王静茹个人简历预览"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#141417] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 顶部操作栏 */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0a0a0a] px-5 py-4">
          <div className="flex items-center gap-2 font-mono-code text-xs text-[#e6fab9]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#f5693c]" />
            <span>PRINT-READY RESUME · 王静茹个人简历</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={profile.identity.resumePdfUrl}
              download={profile.identity.resumeFileName}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#e6fab9] px-4 py-2 text-xs font-extrabold text-[#1a1a1a] hover:bg-[#f0befa] transition"
            >
              <Download className="h-3.5 w-3.5" />
              下载 PDF 文件
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold text-white hover:bg-white/20 transition cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              打印 / 另存中文高清 PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="关闭简历弹窗"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white/75 hover:bg-[#f5693c] hover:text-white transition cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* 可滚动 A4 纸张 */}
        <div className="overflow-y-auto p-4 sm:p-8" data-lenis-prevent>
          <div
            id="printable-resume-sheet"
            className="mx-auto max-w-3xl rounded-2xl bg-[#f0ebe6] p-6 sm:p-10 text-[#1a1a1a] shadow-xl text-left"
          >
            {/* 基本信息头 */}
            <div className="flex flex-col justify-between gap-4 border-b-2 border-[#1a1a1a] pb-5 sm:flex-row sm:items-end">
              <div>
                <div className="flex flex-wrap items-baseline gap-2.5">
                  <h2 className="text-3xl font-black tracking-tight">{profile.identity.nameZh}</h2>
                  <span className="font-mono-code text-xs font-bold text-black/55">
                    {profile.identity.age} · {profile.identity.location}
                  </span>
                </div>
                <p className="mt-1.5 text-sm font-extrabold text-[#4b69f0]">
                  求职意向：{profile.identity.roleHeadline}
                </p>
              </div>
              <div className="space-y-1 text-xs font-mono-code text-black/80 sm:text-right">
                {profile.contact.phone && (
                  <p className="flex items-center gap-1.5 sm:justify-end">
                    <Phone className="h-3.5 w-3.5 text-[#f5693c]" />
                    {profile.contact.phone}
                  </p>
                )}
                {profile.contact.email && (
                  <p className="flex items-center gap-1.5 sm:justify-end">
                    <Mail className="h-3.5 w-3.5 text-[#f5693c]" />
                    {profile.contact.email}
                  </p>
                )}
              </div>
            </div>

            {/* 核心成绩亮点条 */}
            <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {profile.hero.quickStats.map((st) => (
                <div
                  key={st.label}
                  className="rounded-xl border border-black/15 bg-white/80 px-3 py-2.5"
                >
                  <div className="num-tabular text-lg font-black text-[#1a1a1a]">{st.value}</div>
                  <div className="text-[11px] font-semibold text-black/60">{st.label}</div>
                </div>
              ))}
            </div>

            {/* 教育背景 */}
            <div className="mt-6">
              <h3 className="flex items-center gap-2 border-b border-black/15 pb-1.5 text-sm font-black">
                <GraduationCap className="h-4 w-4 text-[#f5693c]" />
                教育背景
              </h3>
              <div className="mt-2.5 text-xs leading-relaxed">
                <div className="flex flex-wrap items-baseline justify-between gap-2 font-bold text-sm">
                  <span>
                    {edu.school} · {edu.major}
                    <span className="ml-2 rounded bg-[#e6fab9] px-1.5 py-0.5 text-[11px] text-[#1a1a1a]">
                      {edu.rank}
                    </span>
                  </span>
                  <span className="font-mono-code text-xs text-black/60">{edu.period}</span>
                </div>
                <p className="mt-1 text-black/75">主修课程：{edu.courses}</p>
              </div>
            </div>

            {/* 工作经验 */}
            <div className="mt-6">
              <h3 className="flex items-center gap-2 border-b border-black/15 pb-1.5 text-sm font-black">
                <Briefcase className="h-4 w-4 text-[#4b69f0]" />
                核心工作经验
              </h3>
              <div className="mt-3 space-y-4">
                {profile.careerTimeline.map((job) => (
                  <div key={`${job.company}-${job.period}`}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-sm font-extrabold">
                        {job.company} · <span className="text-[#a0325a]">{job.role}</span>
                      </span>
                      <span className="font-mono-code text-xs text-black/60">{job.period}</span>
                    </div>
                    <p className="mt-0.5 text-xs font-semibold text-black/80">{job.summary}</p>
                    <ul className="mt-1 list-disc space-y-1 pl-4 text-xs leading-relaxed text-black/75">
                      {job.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* 技能特长 */}
            <div className="mt-6">
              <h3 className="flex items-center gap-2 border-b border-black/15 pb-1.5 text-sm font-black">
                <Sparkles className="h-4 w-4 text-[#29725f]" />
                技能特长与个人亮点
              </h3>
              <ul className="mt-2.5 list-disc space-y-1 pl-4 text-xs leading-relaxed text-black/80">
                {profile.identity.skills.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>

            {/* 荣誉证书 */}
            <div className="mt-6">
              <h3 className="flex items-center gap-2 border-b border-black/15 pb-1.5 text-sm font-black">
                <Award className="h-4 w-4 text-[#f5693c]" />
                荣誉证书
              </h3>
              <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {profile.awards.map((aw) => (
                  <div key={aw.id} className="rounded-lg border border-black/10 bg-white/75 px-3 py-2 text-xs">
                    <span className="font-extrabold text-[#a0325a]">{aw.rank}</span>
                    <span className="mx-1.5 text-black/30">|</span>
                    <span className="font-bold">{aw.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
