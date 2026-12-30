"use client";

import { useEffect, useState } from "react";
import { gsap } from "gsap";
import { WIGGLE_CONFIG } from "@/data/profile";
import { ContactBubbleIcon, JingruWordmark, WorkBlobSvg } from "./BrandArt";
import { useProfile } from "./ProfileContext";
import { smoothScrollTo } from "./SmoothScroll";

interface NavbarProps {
  onOpenResume: () => void;
  onSelectWork: (workId: string) => void;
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
 * 1:1 复刻原站极简对称三段式 Navbar（无顶部多余 PDF 胶囊）：
 * - 左：尖角五芒星橙色溅射图形 + 叠压于星芒之上的「work」文字，悬浮旋转 360° 并弹出作品与导航抽屉
 * - 中：王静茹专属 `jingru.` 标识（悬停抖动，点击触发开场同款全屏笔刷涂鸦回顶）
 * - 右：单枚手绘联系气泡图标，悬浮弹出二维码、电话/邮箱一键复制及「查看完整简历」链接
 */
export function Navbar({ onOpenResume, onSelectWork, onCopyToast }: NavbarProps) {
  const profile = useProfile();
  const [mobileOpenBox, setMobileOpenBox] = useState<"left" | "right" | null>(null);

  useEffect(() => {
    const navbar = document.querySelector(".navbar");
    const footerEl = document.querySelector(".main-footer");
    if (navbar) {
      navbar.classList.add("on-dark");
      navbar.classList.remove("on-light");
    }

    const updateNavbarColor = () => {
      if (!navbar || !footerEl) return;
      const scrollPos = window.scrollY + (navbar as HTMLElement).offsetHeight / 2;

      const horizontalSec = document.querySelector(".horizontal-words-section");
      const horizontalTop = horizontalSec
        ? horizontalSec.getBoundingClientRect().top + window.scrollY
        : Infinity;

      const showreelSection = document.querySelector("#showreel-section");
      const showreelTop = showreelSection
        ? showreelSection.getBoundingClientRect().top + window.scrollY
        : Infinity;

      const serviceCardsSection = document.querySelector(".service-cards-wrapper");
      const serviceCardsTop = serviceCardsSection
        ? serviceCardsSection.getBoundingClientRect().top + window.scrollY
        : Infinity;

      const footerTop = footerEl.getBoundingClientRect().top + window.scrollY;

      if (scrollPos >= footerTop) {
        navbar.classList.add("on-dark");
        navbar.classList.remove("on-light");
      } else if (scrollPos >= serviceCardsTop) {
        navbar.classList.add("on-light");
        navbar.classList.remove("on-dark");
      } else if (scrollPos >= showreelTop) {
        navbar.classList.add("on-dark");
        navbar.classList.remove("on-light");
      } else if (scrollPos >= horizontalTop) {
        navbar.classList.add("on-light");
        navbar.classList.remove("on-dark");
      } else {
        navbar.classList.add("on-dark");
        navbar.classList.remove("on-light");
      }
    };

    window.addEventListener("scroll", updateNavbarColor, { passive: true });
    updateNavbarColor();

    const cleanups: (() => void)[] = [];
    const logoBrand = document.querySelector(".logo-brand");
    if (logoBrand) cleanups.push(initWiggle(logoBrand, WIGGLE_CONFIG.logoBrand));

    const overlay = document.querySelector(".nav-overlay");
    if (overlay) gsap.set(overlay, { opacity: 0, visibility: "hidden" });

    const showOverlay = () => {
      if (!overlay) return;
      gsap.set(overlay, { visibility: "visible" });
      gsap.to(overlay, { opacity: 1, duration: 0.32, ease: "power2.out" });
    };
    const hideOverlay = () => {
      if (!overlay) return;
      gsap.to(overlay, {
        opacity: 0,
        duration: 0.28,
        ease: "power2.in",
        onComplete: () => {
          gsap.set(overlay, { visibility: "hidden" });
        },
      });
    };

    // 左侧作品盒子展开动效（从星芒中心原点缩放生长）
    const navLeft = document.querySelector(".nav-left");
    const workBox = document.querySelector(".nav-work-box");
    const workBlob = document.querySelector(".nav-bar__work-blob-svg");

    if (navLeft && workBox && workBlob) {
      const workInner = workBox.querySelector(".nav-popout-inner");
      const workItems = workInner ? Array.from(workInner.children) : [];

      gsap.set(workBox, { visibility: "visible", scale: 1, opacity: 1 });
      const boxRect = workBox.getBoundingClientRect();
      const blobRect = workBlob.getBoundingClientRect();
      const originX = blobRect.left + blobRect.width / 2 - boxRect.left;
      const originY = blobRect.top + blobRect.height / 2 - boxRect.top;

      gsap.set(workBox, {
        visibility: "hidden",
        scale: 0,
        opacity: 0,
        transformOrigin: `${originX}px ${originY}px`,
      });
      gsap.set(workItems, { y: 10, opacity: 0 });
      gsap.set(workBlob, { transformOrigin: "center center" });

      const onEnterLeft = () => {
        gsap.killTweensOf([workBox, workItems, workBlob]);
        showOverlay();
        gsap.to(workBlob, { rotation: "+=360", duration: 0.7, ease: "power3.inOut" });
        gsap.set(workBox, { visibility: "visible" });
        gsap.fromTo(
          workBox,
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.78, ease: "expo.out" }
        );
        gsap.to(workItems, {
          y: 0,
          opacity: 1,
          duration: 0.42,
          stagger: 0.05,
          ease: "power3.out",
          delay: 0.16,
        });
      };

      const onLeaveLeft = () => {
        gsap.killTweensOf([workBox, workItems, workBlob]);
        hideOverlay();
        gsap.to(workBlob, { rotation: 0, duration: 0.48, ease: "power2.out" });
        gsap.to(workItems, { y: 10, opacity: 0, duration: 0.15, ease: "power2.in" });
        gsap.to(workBox, {
          scale: 0,
          opacity: 0,
          duration: 0.28,
          ease: "expo.in",
          delay: 0.04,
          onComplete: () => {
            gsap.set(workBox, { visibility: "hidden" });
          },
        });
      };

      navLeft.addEventListener("mouseenter", onEnterLeft);
      navLeft.addEventListener("mouseleave", onLeaveLeft);
      cleanups.push(() => {
        navLeft.removeEventListener("mouseenter", onEnterLeft);
        navLeft.removeEventListener("mouseleave", onLeaveLeft);
      });
    }

    // 右侧联系盒子展开动效
    const navRight = document.querySelector(".nav-right");
    const waBox = document.querySelector(".nav-wa-box");
    const contactIcon = document.querySelector(".nav-bar__contact-svg");

    if (navRight && waBox) {
      const waInner = waBox.querySelector(".nav-popout-inner");
      const waItems = waInner ? Array.from(waInner.children) : [];

      gsap.set(waBox, { visibility: "visible", scale: 1, opacity: 1 });
      const waBoxRect = waBox.getBoundingClientRect();
      const iconRect = contactIcon ? contactIcon.getBoundingClientRect() : waBoxRect;
      const waOriginX = iconRect.left + iconRect.width / 2 - waBoxRect.left;
      const waOriginY = iconRect.top + iconRect.height / 2 - waBoxRect.top;

      gsap.set(waBox, {
        visibility: "hidden",
        scale: 0,
        opacity: 0,
        transformOrigin: `${waOriginX}px ${waOriginY}px`,
      });
      gsap.set(waItems, { y: 10, opacity: 0 });

      const onEnterRight = () => {
        gsap.killTweensOf([waBox, waItems]);
        showOverlay();
        gsap.set(waBox, { visibility: "visible" });
        gsap.fromTo(
          waBox,
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.78, ease: "expo.out" }
        );
        gsap.to(waItems, {
          y: 0,
          opacity: 1,
          duration: 0.42,
          stagger: 0.05,
          ease: "power3.out",
          delay: 0.16,
        });
      };

      const onLeaveRight = () => {
        gsap.killTweensOf([waBox, waItems]);
        hideOverlay();
        gsap.to(waItems, { y: 10, opacity: 0, duration: 0.15, ease: "power2.in" });
        gsap.to(waBox, {
          scale: 0,
          opacity: 0,
          duration: 0.28,
          ease: "expo.in",
          delay: 0.04,
          onComplete: () => {
            gsap.set(waBox, { visibility: "hidden" });
          },
        });
      };

      navRight.addEventListener("mouseenter", onEnterRight);
      navRight.addEventListener("mouseleave", onLeaveRight);
      cleanups.push(() => {
        navRight.removeEventListener("mouseenter", onEnterRight);
        navRight.removeEventListener("mouseleave", onLeaveRight);
      });
    }

    // 作品条目徽章抖动 + 图片倾斜
    const workItemEls = document.querySelectorAll(".nav-work-item");
    workItemEls.forEach((item) => {
      const badge = item.querySelector(".nav-work-badge");
      const img = item.querySelector(".nav-work-item__img");
      let wiggleTween: gsap.core.Tween | null = null;

      const onItemEnter = () => {
        if (badge) {
          gsap.set(badge, { transformOrigin: "center center" });
          wiggleTween = gsap.to(badge, {
            rotation: 5,
            duration: 0.15,
            repeat: -1,
            yoyo: true,
            ease: "steps(1)",
          });
        }
        if (img) gsap.to(img, { rotation: 14, scale: 1.14, duration: 0.25, ease: "power2.out" });
      };

      const onItemLeave = () => {
        if (wiggleTween) wiggleTween.kill();
        if (badge) gsap.to(badge, { rotation: 0, duration: 0.3, ease: "power2.out" });
        if (img) gsap.to(img, { rotation: 0, scale: 1, duration: 0.3, ease: "power2.out" });
      };

      item.addEventListener("mouseenter", onItemEnter);
      item.addEventListener("mouseleave", onItemLeave);
      cleanups.push(() => {
        item.removeEventListener("mouseenter", onItemEnter);
        item.removeEventListener("mouseleave", onItemLeave);
      });
    });

    // 全部作品按钮文字抖动
    const workBtn = document.querySelector(".nav-work-btn");
    if (workBtn) {
      let btnWiggle: gsap.core.Tween | null = null;
      const btnText = workBtn.querySelector(".nav-work-btn__text");
      const onBtnEnter = () => {
        if (btnText) {
          gsap.set(btnText, { transformOrigin: "center center", display: "inline-block" });
          btnWiggle = gsap.to(btnText, {
            rotation: 4,
            duration: 0.12,
            repeat: -1,
            yoyo: true,
            ease: "steps(1)",
          });
        }
      };
      const onBtnLeave = () => {
        if (btnWiggle) btnWiggle.kill();
        if (btnText) gsap.to(btnText, { rotation: 0, duration: 0.3, ease: "power2.out" });
      };
      workBtn.addEventListener("mouseenter", onBtnEnter);
      workBtn.addEventListener("mouseleave", onBtnLeave);
      cleanups.push(() => {
        workBtn.removeEventListener("mouseenter", onBtnEnter);
        workBtn.removeEventListener("mouseleave", onBtnLeave);
      });
    }

    return () => {
      window.removeEventListener("scroll", updateNavbarColor);
      cleanups.forEach((fn) => fn());
    };
  }, []);

  const previewWorks = profile.worksSection.works.slice(0, 3);

  const toggleMobileBox = (side: "left" | "right") => {
    if (window.innerWidth > 768) return;
    setMobileOpenBox((prev) => (prev === side ? null : side));
  };

  return (
    <>
      <div className="nav-overlay" onClick={() => setMobileOpenBox(null)} />
      <nav className="navbar" aria-label="主导航">
        {/* 左侧：1:1 尖角五芒星橙色溅射图形 + 叠压于星芒之上的 work */}
        <div
          className={`nav-left ${mobileOpenBox === "left" ? "is-open" : ""}`}
          onClick={() => toggleMobileBox("left")}
        >
          <div className={`nav-hover-trigger ${mobileOpenBox === "left" ? "is-open" : ""}`}>
            <div className="logo-work-container">
              <WorkBlobSvg className="nav-bar__work-blob-svg" />
              <span className="logo-work-text">work</span>
            </div>

            <div className="nav-popout nav-work-box" onClick={(e) => e.stopPropagation()}>
              <div className="nav-popout-inner">
                <div className="nav-anchor-pills">
                  {[
                    { label: "战绩数据", href: "#motion-card-section" },
                    { label: "代表作品", href: "#showreel-section" },
                    { label: "荣誉奖状", href: "#cards-section" },
                    { label: "摄影精选", href: "#photography" },
                  ].map((item) => (
                    <button
                      key={item.href}
                      type="button"
                      className="nav-anchor-pill"
                      onClick={() => {
                        setMobileOpenBox(null);
                        smoothScrollTo(item.href);
                      }}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                {previewWorks.map((w) => (
                  <button
                    key={w.id}
                    type="button"
                    className="nav-work-item"
                    onClick={() => {
                      setMobileOpenBox(null);
                      onSelectWork(w.id);
                    }}
                  >
                    <div className="nav-work-item__img-wrap">
                      <img src={w.coverImage} loading="eager" alt={w.title} className="nav-work-item__img" />
                    </div>
                    <div className="nav-work-item__text">
                      <span className={`nav-work-badge badge-${w.badgeTone}`}>{w.companyTag}</span>
                      <h4 className="nav-work-title">{w.title}</h4>
                    </div>
                  </button>
                ))}

                <button
                  type="button"
                  className="nav-work-btn"
                  onClick={() => {
                    setMobileOpenBox(null);
                    smoothScrollTo("#showreel-section");
                  }}
                >
                  <span className="nav-work-btn__text">查看全部作品 →</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 中央：王静茹专属艺术字标（点击触发开场同款全屏笔刷涂鸦回顶） */}
        <div className="nav-center">
          <div className="logo-brand" role="button" tabIndex={0} aria-label="回到顶部并播放转场">
            <JingruWordmark text={profile.identity.nameEn} className="w-full h-auto" />
          </div>
        </div>

        {/* 右侧：极简纯单枚联系图标（已移除多余顶部 PDF 按钮，保持 1:1 极简对称） */}
        <div
          className={`nav-right ${mobileOpenBox === "right" ? "is-open" : ""}`}
          onClick={() => toggleMobileBox("right")}
        >
          <div className={`nav-hover-trigger ${mobileOpenBox === "right" ? "is-open" : ""}`}>
            <button type="button" className="logo-contact" aria-label="联系方式与二维码">
              <ContactBubbleIcon className="nav-bar__contact-svg" />
            </button>

            <div className="nav-popout nav-wa-box" onClick={(e) => e.stopPropagation()}>
              <div className="nav-popout-inner">
                <div className="nav-wa-qr-box">
                  {profile.contact.wechatQrImage ? (
                    <img src={profile.contact.wechatQrImage} alt="联系二维码" className="h-full w-full object-contain" />
                  ) : (
                    <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
                      <rect x="4" y="4" width="32" height="32" rx="4" fill="#1a1a1a" />
                      <rect x="10" y="10" width="20" height="20" rx="2" fill="#fff" />
                      <rect x="15" y="15" width="10" height="10" rx="1" fill="#1a1a1a" />
                      <rect x="84" y="4" width="32" height="32" rx="4" fill="#1a1a1a" />
                      <rect x="90" y="10" width="20" height="20" rx="2" fill="#fff" />
                      <rect x="95" y="15" width="10" height="10" rx="1" fill="#1a1a1a" />
                      <rect x="4" y="84" width="32" height="32" rx="4" fill="#1a1a1a" />
                      <rect x="10" y="90" width="20" height="20" rx="2" fill="#fff" />
                      <rect x="15" y="95" width="10" height="10" rx="1" fill="#1a1a1a" />
                      <rect x="44" y="8" width="8" height="16" fill="#1a1a1a" />
                      <rect x="60" y="12" width="12" height="8" fill="#1a1a1a" />
                      <rect x="46" y="46" width="28" height="28" rx="6" fill="#4b69f0" />
                      <text x="60" y="64" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="900">
                        JR
                      </text>
                      <rect x="12" y="52" width="22" height="8" fill="#1a1a1a" />
                      <rect x="84" y="52" width="24" height="8" fill="#1a1a1a" />
                      <rect x="46" y="86" width="16" height="12" fill="#1a1a1a" />
                      <rect x="70" y="88" width="14" height="20" fill="#1a1a1a" />
                      <rect x="92" y="92" width="20" height="20" fill="#f5693c" />
                    </svg>
                  )}
                </div>
                <h4 className="nav-wa-title">联系{profile.identity.nameZh}</h4>
                <p className="nav-wa-desc">欢迎面试邀约、全职编导/剪辑岗位或项目合作</p>

                <div className="nav-wa-copy-row">
                  {profile.contact.phone && (
                    <button
                      type="button"
                      className="nav-wa-copy-btn"
                      onClick={() => onCopyToast(profile.contact.phone, "手机号")}
                    >
                      电话：{profile.contact.phoneDisplay || profile.contact.phone}（点击复制）
                    </button>
                  )}
                  {profile.contact.wechatId && (
                    <button
                      type="button"
                      className="nav-wa-copy-btn"
                      onClick={() => onCopyToast(profile.contact.wechatId, "微信号")}
                    >
                      微信：{profile.contact.wechatId}（点击复制）
                    </button>
                  )}
                  {profile.contact.email && (
                    <button
                      type="button"
                      className="nav-wa-copy-btn"
                      onClick={() => onCopyToast(profile.contact.email, "邮箱")}
                    >
                      邮箱：{profile.contact.email}
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  className="nav-wa-link"
                  onClick={() => {
                    setMobileOpenBox(null);
                    onOpenResume();
                  }}
                >
                  <span className="nav-wa-link-text">在线预览完整简历</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="100%"
                    viewBox="0 0 169 10"
                    fill="none"
                    className="draw-btn__svg nav-wa-link-svg"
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
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
