"use client";

import { useCallback, useState } from "react";
import { ProfileConfig } from "@/data/profile";
import { ProfileProvider } from "./ProfileContext";
import { SvgSymbols } from "./SvgSymbols";
import { SmoothScroll } from "./SmoothScroll";
import { CursorBubble } from "./CursorBubble";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { HorizontalWords } from "./HorizontalWords";
import { DataMotionCards } from "./DataMotionCards";
import { FeaturedWorks } from "./FeaturedWorks";
import { AwardsFanCards } from "./AwardsFanCards";
import { EndorsementMarquee } from "./EndorsementMarquee";
import { PhotographyArchive } from "./PhotographyArchive";
import { FooterSection } from "./FooterSection";
import { TransitionScribble } from "./TransitionScribble";
import { ResumeModal } from "./ResumeModal";
import { CertificateLightbox } from "./CertificateLightbox";

/**
 * 1:1 复刻原站 app/page.jsx 完整 DOM 骨架与模块编排：
 * Header(Navbar + Rounded Cinema Hero) -> HorizontalWords -> MotionCards(InertiaPlugin)
 * -> Showreel(Dark Works Showcase) -> ServiceCards(5色扇形荣誉/履历卡) -> DoubleMarquee(双列纵向跑马灯)
 * -> PhotographyArchive(15%副线摄影) -> Footer(皇家蓝圆角+物理推开贴纸+Credits) -> TransitionScribble(开场+回顶涂鸦)
 */
export function PortfolioApp({ initialProfile }: { initialProfile: ProfileConfig }) {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [activeAwardId, setActiveAwardId] = useState<string | null>(null);
  const [selectedWorkId, setSelectedWorkId] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const handleCopyToast = useCallback(async (text: string, label: string) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      const msg = `已复制${label}：${text}`;
      setToastMsg(msg);
      window.setTimeout(() => setToastMsg((curr) => (curr === msg ? null : curr)), 2600);
    } catch {
      const msg = `请手动复制${label}：${text}`;
      setToastMsg(msg);
      window.setTimeout(() => setToastMsg((curr) => (curr === msg ? null : curr)), 2600);
    }
  }, []);

  return (
    <ProfileProvider value={initialProfile}>
      <SvgSymbols />
      <SmoothScroll />
      <CursorBubble />

      <header className="main-header">
        <Navbar
          onOpenResume={() => setResumeOpen(true)}
          onSelectWork={(workId) => setSelectedWorkId(workId)}
          onCopyToast={handleCopyToast}
        />
        <HeroSection />
      </header>

      <HorizontalWords />

      <main>
        <div className="content-section motion-cards-wrapper">
          <DataMotionCards />
        </div>

        <FeaturedWorks
          externalSelectedWorkId={selectedWorkId}
          onClearExternalWork={() => setSelectedWorkId(null)}
          onOpenCertificate={(id) => setActiveAwardId(id)}
        />

        <div className="content-section service-cards-wrapper">
          <AwardsFanCards onOpenCertificate={(id) => setActiveAwardId(id)} />
        </div>
      </main>

      <section className="Double-marquee">
        <EndorsementMarquee />
      </section>

      <PhotographyArchive />

      <footer className="main-footer">
        <FooterSection
          onOpenResume={() => setResumeOpen(true)}
          onCopyToast={handleCopyToast}
        />
      </footer>

      {/* 进站自动播放 + 点击中心 Logo 触发的全屏笔刷涂鸦开场/转场 */}
      <TransitionScribble />

      {/* 全局弹窗：完整中文 A4 PDF 简历 & 高清奖状证书 Lightbox */}
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <CertificateLightbox
        awardId={activeAwardId}
        onClose={() => setActiveAwardId(null)}
        onSelectAward={(id) => setActiveAwardId(id)}
      />

      {/* 全局复制提示 Toast */}
      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-[11000] -translate-x-1/2 rounded-full border-2 border-[#1a1a1a] bg-[#e6fab9] px-5 py-2.5 text-xs font-extrabold text-[#1a1a1a] shadow-2xl"
        >
          {toastMsg}
        </div>
      )}
    </ProfileProvider>
  );
}
