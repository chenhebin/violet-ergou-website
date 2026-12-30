"use client";

import { useEffect } from "react";
import { gsap } from "gsap";

/**
 * 1:1 复刻原站粉色弹跳对话气泡光标（.cursor-bubble）
 * - 移动端（<= 768px 或粗指针）自动停用
 * - 悬停交互目标时使用原站同款 `elastic.out(1, 0.4)` 弹出，并动态切换文案
 */
export function CursorBubble() {
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 769px) and (pointer: fine)");
    if (!mq.matches) return;

    const cursorBubble = document.querySelector<HTMLDivElement>(".cursor-bubble");
    if (!cursorBubble) return;

    const xTo = gsap.quickTo(cursorBubble, "x", { duration: 0.5, ease: "power3" });
    const yTo = gsap.quickTo(cursorBubble, "y", { duration: 0.5, ease: "power3" });

    let isHoveringClickable = false;
    gsap.set(cursorBubble, { rotation: -30, scale: 0, opacity: 0 });

    const targetSelector =
      ".footer-column h3, .footer-map-link span, .footer-email, .footer-whatsapp, .single-social, .logo-brand, .nav-work-btn, .motion-card__card, .showreel-card, .card-award-btn, .photo-frame-card";

    const resolveLabel = (el: Element) => {
      if (el.matches(".logo-brand")) return "回到顶部";
      if (el.matches(".nav-work-btn")) return "全部作品";
      if (el.matches(".motion-card__card")) return "查看溯源";
      if (el.matches(".showreel-card")) return "查看案例";
      if (el.matches(".card-award-btn")) return "查看奖状";
      if (el.matches(".photo-frame-card")) return "放大预览";
      if (el.matches(".footer-email, .footer-whatsapp")) return "一键复制";
      return "click";
    };

    const onMouseMove = (e: MouseEvent) => {
      xTo(e.clientX + 14);
      yTo(e.clientY - 42);
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as Element | null;
      const found = target?.closest(targetSelector);

      if (found) {
        cursorBubble.textContent = resolveLabel(found);
        if (!isHoveringClickable) {
          isHoveringClickable = true;
          gsap.killTweensOf(cursorBubble, "opacity,scale,rotation");
          gsap.to(cursorBubble, {
            opacity: 1,
            scale: 1,
            rotation: 0,
            duration: 1.5,
            delay: 0.06,
            ease: "elastic.out(1, 0.4)",
          });
        }
      } else if (isHoveringClickable) {
        isHoveringClickable = false;
        gsap.killTweensOf(cursorBubble, "opacity,scale,rotation");
        gsap.to(cursorBubble, {
          opacity: 0,
          scale: 0,
          rotation: -30,
          duration: 0.28,
          ease: "sine.inOut",
        });
      }
    };

    const onMouseLeave = () => {
      if (isHoveringClickable) {
        isHoveringClickable = false;
        gsap.killTweensOf(cursorBubble, "opacity,scale,rotation");
        gsap.to(cursorBubble, {
          opacity: 0,
          scale: 0,
          rotation: -30,
          duration: 0.28,
          ease: "sine.inOut",
        });
      }
    };

    window.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseover", onMouseOver);
    document.addEventListener("mouseleave", onMouseLeave);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return <div className="cursor-bubble">click</div>;
}
