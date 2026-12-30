"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { WIGGLE_CONFIG } from "@/data/profile";
import { FooterGiantWordmark, PlayfulSticker, SocialPlatformIcon } from "./BrandArt";
import { useProfile } from "./ProfileContext";
import { smoothScrollTo } from "./SmoothScroll";

gsap.registerPlugin(ScrollTrigger);

interface FooterSectionProps {
  onOpenResume: () => void;
  onCopyToast: (text: string, label: string) => void;
}

function initWiggle(element: Element, intensity: number) {
  const target = element.querySelector("[data-wiggle-target]") || element;
  gsap.set(target, { transformOrigin: "center center" });
  let tween: gsap.core.Tween | null = null;
  const onEnter = () => {
    tween = gsap.to(target, {
      rotation: intensity,
      duration: 0.17,
      repeat: -1,
      yoyo: true,
      ease: "steps(1)",
    });
  };
  const onLeave = () => {
    if (tween) {
      tween.kill();
      gsap.to(target, { rotation: 0, duration: 0.3, ease: "power2.out" });
    }
  };
  element.addEventListener("mouseenter", onEnter);
  element.addEventListener("mouseleave", onLeave);
  return () => {
    element.removeEventListener("mouseenter", onEnter);
    element.removeEventListener("mouseleave", onLeave);
  };
}

/**
 * 模块 8：1:1 复刻原站标志性皇家蓝圆角页脚（Footer.jsx + footer.css）
 * - 顶部 3 列白胶囊徽章 + 抖动交互文字 + 双线手绘下划线动画
 * - 底部通栏白色 `jingru.` 巨型字标
 * - 6 枚原创编导/剪辑/摄影贴纸：随滚动弹出（`back.out(1.7)`）+ 鼠标靠近速度推开物理互动（`elastic.out(1, 0.35)`）
 * - 右下角可弹性撑开的黑色 `credits` 抽屉盒
 */
export function FooterSection({ onOpenResume, onCopyToast }: FooterSectionProps) {
  const profile = useProfile();
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const cleanups: (() => void)[] = [];

    // 1. 下划线重绘动效
    const mapLink = root.querySelector(".footer-map-link");
    if (mapLink) {
      const paths = mapLink.querySelectorAll<SVGPathElement>(".draw-btn__svg path");
      paths.forEach((p) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: 0 });
      });
      const onEnter = () =>
        gsap.fromTo(
          paths,
          { strokeDashoffset: (_i: number, el: SVGPathElement) => el.getTotalLength() },
          { strokeDashoffset: 0, duration: 0.5, ease: "power2.out", stagger: 0.1, overwrite: true }
        );
      const onLeave = () =>
        gsap.to(paths, { strokeDashoffset: 0, duration: 0.4, ease: "power2.out", overwrite: true });
      mapLink.addEventListener("mouseenter", onEnter);
      mapLink.addEventListener("mouseleave", onLeave);
      cleanups.push(() => {
        mapLink.removeEventListener("mouseenter", onEnter);
        mapLink.removeEventListener("mouseleave", onLeave);
      });
    }

    // 2. 1:1 原站 Credits 黑色弹性展开盒
    const creditsWrapper = root.querySelector<HTMLElement>(".footer-credits-wrapper");
    if (creditsWrapper) {
      const creditsBox = creditsWrapper.querySelector<HTMLElement>(".credits-box");
      const creditsBtn = creditsWrapper.querySelector<HTMLElement>(".footer-credits");
      if (creditsBox && creditsBtn) {
        const creditsItems = creditsBox.querySelectorAll<HTMLElement>(".credits-item");
        gsap.set(creditsBox, { visibility: "visible", width: "auto", height: "auto", opacity: 1 });
        const boxRect = creditsBox.getBoundingClientRect();
        const fullWidth = boxRect.width;
        const fullHeight = boxRect.height;
        const startY = creditsBtn.offsetHeight + 15;

        gsap.set(creditsBox, { visibility: "hidden", width: 0, height: 0, opacity: 0, y: startY });
        gsap.set(creditsItems, { y: fullHeight });

        const onEnter = () => {
          gsap.set(creditsBox, { visibility: "visible" });
          gsap.killTweensOf([creditsBox, creditsItems]);
          gsap.to(creditsBox, {
            width: fullWidth,
            height: fullHeight,
            opacity: 1,
            y: 0,
            duration: 0.45,
            ease: "power3.out",
          });
          gsap.to(creditsItems, {
            y: 0,
            duration: 0.5,
            stagger: 0.04,
            ease: "power3.out",
            delay: 0.08,
          });
        };

        const onLeave = () => {
          gsap.killTweensOf([creditsBox, creditsItems]);
          gsap.to(creditsBox, {
            width: 0,
            height: 0,
            opacity: 0,
            y: startY,
            duration: 0.35,
            ease: "power3.in",
            onComplete: () => {
              gsap.set(creditsBox, { visibility: "hidden" });
            },
          });
          gsap.to(creditsItems, {
            y: fullHeight,
            duration: 0.4,
            ease: "power3.in",
            stagger: -0.03,
            delay: 0.08,
          });
        };

        creditsWrapper.addEventListener("mouseenter", onEnter);
        creditsWrapper.addEventListener("mouseleave", onLeave);
        cleanups.push(() => {
          creditsWrapper.removeEventListener("mouseenter", onEnter);
          creditsWrapper.removeEventListener("mouseleave", onLeave);
        });
      }
    }

    // 3. 1:1 原站 6 枚页脚贴纸随滚动弹出 + 鼠标速度靠近推开弹性回弹
    const footerStickers = gsap.utils.toArray<HTMLElement>(".footer-sticker");
    const stickerRotations = [12, -10, 8, -12, 10, -8];

    const ctx = gsap.context(() => {
      gsap.set(footerStickers, { scale: 0, opacity: 0, transformOrigin: "center bottom" });
      footerStickers.forEach((sticker, i) => {
        gsap.set(sticker, { rotation: stickerRotations[i % stickerRotations.length] });
      });

      gsap.to(footerStickers, {
        scale: 1,
        opacity: 1,
        rotation: (i: number) => stickerRotations[i % stickerRotations.length] * 0.7,
        duration: 0.7,
        ease: "back.out(1.7)",
        stagger: 0.12,
        scrollTrigger: {
          trigger: ".footer-stickers",
          start: "top 82%",
          toggleActions: "play none none reverse",
        },
      });
    }, root);

    const isDesktop = window.matchMedia("(min-width: 769px) and (pointer: fine)").matches;
    if (isDesktop) {
      footerStickers.forEach((sticker, i) => {
        const baseRotation = stickerRotations[i % stickerRotations.length] * 0.7;
        const PROXIMITY_RADIUS = 180;
        const STRENGTH = 4;
        const MAX_PUSH = 55;
        const MIN_SPEED = 3;
        let prevX = 0;
        let prevY = 0;
        const clamp = (v: number, max: number) => Math.max(-max, Math.min(max, v));

        const onMove = (e: MouseEvent) => {
          const dx = e.clientX - prevX;
          const dy = e.clientY - prevY;
          prevX = e.clientX;
          prevY = e.clientY;

          const rect = sticker.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
          const onSticker =
            e.clientX >= rect.left &&
            e.clientX <= rect.right &&
            e.clientY >= rect.top &&
            e.clientY <= rect.bottom;
          const speed = Math.hypot(dx, dy);
          const isOverCreditsBox = (e.target as Element | null)?.closest(".credits-box") !== null;

          if (!onSticker && !isOverCreditsBox && dist < PROXIMITY_RADIUS && speed > MIN_SPEED) {
            const falloff = 1 - dist / PROXIMITY_RADIUS;
            const pushX = clamp(dx * STRENGTH * falloff, MAX_PUSH);
            const pushY = clamp(dy * STRENGTH * falloff, MAX_PUSH);
            gsap.killTweensOf(sticker);
            gsap.to(sticker, {
              x: pushX,
              y: pushY,
              rotation: baseRotation + pushX * 0.25,
              duration: 0.18,
              ease: "power3.out",
            });
            gsap.to(sticker, {
              x: 0,
              y: 0,
              rotation: baseRotation,
              duration: 1.1,
              ease: "elastic.out(1, 0.35)",
              delay: 0.18,
            });
          }
        };

        document.addEventListener("mousemove", onMove);
        cleanups.push(() => document.removeEventListener("mousemove", onMove));
      });
    }

    // 4. 抖动微交互
    const wiggleMap = [
      { selector: ".footer-column:first-child h3", intensity: WIGGLE_CONFIG.jobHeading },
      { selector: ".footer-map-link span", intensity: WIGGLE_CONFIG.resumeLink },
      { selector: ".footer-email", intensity: WIGGLE_CONFIG.email },
      { selector: ".footer-whatsapp", intensity: WIGGLE_CONFIG.phone },
      { selector: ".single-social", intensity: WIGGLE_CONFIG.socials },
    ];
    wiggleMap.forEach(({ selector, intensity }) => {
      root.querySelectorAll(selector).forEach((el) => {
        cleanups.push(initWiggle(el, intensity));
      });
    });

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, []);

  return (
    <div ref={rootRef} className="footer-inner" id="footer">
      {/* 顶部三列信息 */}
      <div className="footer-top">
        <div className="footer-column">
          <span className="footer-badge">{profile.contact.statusBadge}</span>
          <h3 onClick={onOpenResume}>{profile.contact.statusHeading}</h3>
        </div>

        <div className="footer-column">
          <span className="footer-badge">{profile.contact.baseBadge}</span>
          <address>
            {profile.contact.baseLine1}
            <br />
            {profile.contact.baseLine2}
          </address>
          <button type="button" onClick={onOpenResume} className="footer-map-link">
            <span>预览 &amp; 下载 PDF 简历</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="100%"
              viewBox="0 0 169 10"
              fill="none"
              className="draw-btn__svg"
              aria-hidden="true"
            >
              <path
                d="M1 6.5661C56.3941 3.06082 112.187 1.20095 168 0.999878"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.4"
              />
              <path
                d="M32.1313 8.63371C68.2147 6.92799 104.462 6.13378 140.695 6.25107"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.4"
              />
            </svg>
          </button>
        </div>

        <div className="footer-column">
          <span className="footer-badge">{profile.contact.contactBadge}</span>
          {profile.contact.email && (
            <button
              type="button"
              onClick={() => onCopyToast(profile.contact.email, "邮箱")}
              className="footer-email"
            >
              {profile.contact.email}
            </button>
          )}
          {profile.contact.phone && (
            <button
              type="button"
              onClick={() => onCopyToast(profile.contact.phone, "手机号")}
              className="footer-whatsapp"
            >
              Tel · {profile.contact.phoneDisplay || profile.contact.phone}
            </button>
          )}
          {profile.contact.wechatId && (
            <button
              type="button"
              onClick={() => onCopyToast(profile.contact.wechatId, "微信号")}
              className="footer-whatsapp"
            >
              WeChat · {profile.contact.wechatId}
            </button>
          )}
          <p className="footer-note">{profile.contact.note}</p>

          <div className="footer-socials" id="footer-socials">
            {(
              [
                { kind: "douyin", label: "抖音作品集", href: "#showreel-section" },
                { kind: "xhs", label: "小红书视觉志", href: "#photography" },
                { kind: "bili", label: "哔哩哔哩片库", href: "#showreel-section" },
                { kind: "xianyu", label: "闲鱼修图 1k+", href: "#motion-card-section" },
              ] as const
            ).map((soc) => (
              <a
                key={soc.kind}
                href={soc.href}
                aria-label={soc.label}
                title={soc.label}
                onClick={(e) => {
                  e.preventDefault();
                  smoothScrollTo(soc.href);
                }}
                className="single-social"
              >
                <SocialPlatformIcon kind={soc.kind} />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* 底部巨型通栏字标 + 6 枚物理互动贴纸 + Credits 盒子 */}
      <div className="footer-bottom">
        <div className="footer-big-text">
          <FooterGiantWordmark text={profile.identity.nameEn} className="footer-logo__svg" />
        </div>

        <div className="footer-stickers">
          <div className="footer-sticker sticker-smiley">
            <PlayfulSticker name="smiley" className="w-full h-auto" />
          </div>
          <div className="footer-sticker sticker-heart">
            <PlayfulSticker name="scissors" className="w-full h-auto" />
          </div>
          <div className="footer-sticker sticker-hands">
            <PlayfulSticker name="hands" className="w-full h-auto" />
          </div>
          <div className="footer-sticker sticker-100">
            <PlayfulSticker name="top1" className="w-full h-auto" />
          </div>
          <div className="footer-sticker sticker-camera">
            <PlayfulSticker name="camera" className="w-full h-auto" />
          </div>
          <div className="footer-sticker sticker-boom">
            <PlayfulSticker name="boom" className="w-full h-auto" />
          </div>
        </div>

        <div className="footer-bottom-row">
          <div />
          <div className="footer-credits-wrapper">
            <div className="credits-box">
              <div className="credits-content">
                {profile.contact.credits.map((c) => (
                  <div key={c.label} className="credits-item credit-wiggle">
                    <div className="overflow-wrapper">
                      <span className="credits-label">{c.label}</span>
                    </div>
                    <div className="overflow-wrapper">
                      <span className="credits-name">{c.name}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <button type="button" className="footer-credits">
              credits
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
