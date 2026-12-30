"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { MuteBubbleBlobSvg, OvalUnderlineSvg, PinkStarSvg, PlayfulSticker } from "./BrandArt";
import { useProfile } from "./ProfileContext";
import { smoothScrollTo } from "./SmoothScroll";

/**
 * 模块 1：1:1 复刻原站 VimeoHero 电影画幅首屏
 * - 圆角 24px 嵌于 #f0ebe6 米白画布的全屏电影框
 * - 超大号底部居中混排大标题（Epilogue 粗体 + 衬线斜体 + 浮动贴纸 + 粉星 + 手绘椭圆圈选动画）
 * - 136px 弹性有机色块 Mute/Unmute 跟随光标（`elastic.out(1, 0.4)`）
 * - 预留标准 `<video playsInline muted loop />` 混剪槽位，左下角播放/暂停与全屏控件
 */
export function HeroSection() {
  const profile = useProfile();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const playerRef = useRef<HTMLDivElement | null>(null);
  const bubbleRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const controlsRef = useRef<HTMLDivElement | null>(null);
  const statsRef = useRef<HTMLDivElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // 卸载清理 WebAudio
  useEffect(() => {
    return () => {
      audioCtxRef.current?.close().catch(() => {});
    };
  }, []);

  // 1:1 复刻原站弹性 Mute/Unmute 跟随大气泡
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 769px) and (pointer: fine)");
    if (!mq.matches) return;

    const bubble = bubbleRef.current;
    const hero = playerRef.current;
    const title = titleRef.current;
    const controls = controlsRef.current;
    const stats = statsRef.current;
    if (!bubble || !hero) return;

    const xTo = gsap.quickTo(bubble, "x", { duration: 0.5, ease: "power3" });
    const yTo = gsap.quickTo(bubble, "y", { duration: 0.5, ease: "power3" });

    const onMove = (e: MouseEvent) => {
      xTo(e.clientX + 13);
      yTo(e.clientY - 43);
    };

    const onEnter = () => {
      gsap.killTweensOf(bubble, "opacity,scale,rotation");
      gsap.to(bubble, {
        opacity: 1,
        scale: 1,
        rotation: 0,
        duration: 1.7,
        delay: 0.05,
        ease: "elastic.out(1, 0.4)",
      });
    };

    const onLeave = () => {
      gsap.killTweensOf(bubble, "opacity,scale,rotation");
      gsap.to(bubble, { opacity: 0, scale: 0, rotation: -30, duration: 0.3, ease: "sine.inOut" });
    };

    const hideBubble = () => {
      gsap.killTweensOf(bubble, "opacity,scale,rotation");
      gsap.to(bubble, { opacity: 0, scale: 0, rotation: -30, duration: 0.25, ease: "sine.inOut" });
    };

    const showBubble = () => {
      gsap.killTweensOf(bubble, "opacity,scale,rotation");
      gsap.to(bubble, { opacity: 1, scale: 1, rotation: 0, duration: 0.32, ease: "sine.inOut" });
    };

    window.addEventListener("mousemove", onMove);
    hero.addEventListener("mouseenter", onEnter);
    hero.addEventListener("mouseleave", onLeave);
    title?.addEventListener("mouseenter", hideBubble);
    title?.addEventListener("mouseleave", showBubble);
    controls?.addEventListener("mouseenter", hideBubble);
    controls?.addEventListener("mouseleave", showBubble);
    stats?.addEventListener("mouseenter", hideBubble);
    stats?.addEventListener("mouseleave", showBubble);

    return () => {
      window.removeEventListener("mousemove", onMove);
      hero.removeEventListener("mouseenter", onEnter);
      hero.removeEventListener("mouseleave", onLeave);
      title?.removeEventListener("mouseenter", hideBubble);
      title?.removeEventListener("mouseleave", showBubble);
      controls?.removeEventListener("mouseenter", hideBubble);
      controls?.removeEventListener("mouseleave", showBubble);
      stats?.removeEventListener("mouseenter", hideBubble);
      stats?.removeEventListener("mouseleave", showBubble);
    };
  }, []);

  const togglePlay = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (videoRef.current) {
      if (isPlaying) videoRef.current.pause();
      else videoRef.current.play().catch(() => {});
    }
    setIsPlaying((p) => !p);
  };

  const toggleMute = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);

    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
      if (!nextMuted) videoRef.current.play().catch(() => {});
      return;
    }

    // Demo 占位动态视觉下提供克制柔和的电影暗房环境音反馈
    try {
      if (!nextMuted) {
        if (!audioCtxRef.current) {
          const AudioCtx =
            window.AudioContext ||
            (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
          const ctx = new AudioCtx();
          const gain = ctx.createGain();
          gain.gain.setValueAtTime(0.0001, ctx.currentTime);
          gain.connect(ctx.destination);
          const osc1 = ctx.createOscillator();
          const osc2 = ctx.createOscillator();
          const filter = ctx.createBiquadFilter();
          filter.type = "lowpass";
          filter.frequency.value = 320;
          osc1.type = "sine";
          osc1.frequency.value = 110;
          osc2.type = "triangle";
          osc2.frequency.value = 164.81;
          osc1.connect(filter);
          osc2.connect(filter);
          filter.connect(gain);
          osc1.start();
          osc2.start();
          audioCtxRef.current = ctx;
          gainRef.current = gain;
        }
        if (audioCtxRef.current.state === "suspended") {
          audioCtxRef.current.resume().catch(() => {});
        }
        gainRef.current?.gain.cancelScheduledValues(audioCtxRef.current.currentTime);
        gainRef.current?.gain.linearRampToValueAtTime(0.028, audioCtxRef.current.currentTime + 0.35);
      } else if (audioCtxRef.current && gainRef.current) {
        gainRef.current.gain.cancelScheduledValues(audioCtxRef.current.currentTime);
        gainRef.current.gain.linearRampToValueAtTime(0.0001, audioCtxRef.current.currentTime + 0.25);
      }
    } catch {
      // 忽略自动播放限制
    }
  };

  const toggleFullscreen = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!document.fullscreenElement) {
      playerRef.current?.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  return (
    <>
      {/* 1:1 原站弹性有机色块 Mute/Unmute 跟随光标 */}
      <div
        ref={bubbleRef}
        className={`vimeo-mute-bubble ${isMuted ? "is--muted" : "is--unmuted"}`}
        style={{ pointerEvents: "none" }}
      >
        <div className="vimeo-mute-bubble__blob">
          <MuteBubbleBlobSvg className="vimeo-mute-bubble__blob-svg" />
          <div className="vimeo-mute-bubble__icon vimeo-mute-bubble__mute">
            <svg viewBox="0 0 54 54" fill="none">
              <path
                d="M12.3818 8.50039C12.8934 7.92803 13.7447 7.84041 14.3584 8.26992L14.501 8.41738L52.001 41.9174C52.6204 42.5885 52.6243 43.4317 52.1182 43.9984C51.6007 44.5775 50.7353 44.6609 50.1201 44.2143L44.999 39.6488C44.2681 40.687 43.4506 41.6601 42.5557 42.5551C41.9699 43.1407 41.0203 43.1408 40.4346 42.5551C39.8493 41.9693 39.8492 41.0197 40.4346 40.434C41.2902 39.5783 42.0647 38.6412 42.7451 37.6361L37.8271 33.2416C37.2776 34.1931 36.6101 35.068 35.8389 35.8393C35.2532 36.4247 34.3035 36.4246 33.7178 35.8393C33.1321 35.2534 33.132 34.3029 33.7178 33.7172C34.452 32.9828 35.0644 32.1286 35.5273 31.1879L29 25.3559V43.4994C28.9999 44.5517 27.7389 45.0778 26.6914 44.7631L14.6846 37.0785C14.6042 37.0272 14.5104 36.9995 14.415 36.9994H8.5C6.56706 36.9994 5.0001 35.4323 5 33.4994V20.4994C5.00017 18.5666 6.56711 16.9994 8.5 16.9994H14.415L17.5225 15.1029L12.501 10.6176C11.8788 9.94899 11.8646 9.07956 12.3818 8.50039Z"
                fill="currentColor"
              />
              <path
                d="M26.6914 9.23574C27.7389 8.92026 28.9999 9.44611 29 10.4994V17.348L22.7451 11.7602L26.6914 9.23574Z"
                fill="currentColor"
              />
            </svg>
          </div>
          <div className="vimeo-mute-bubble__icon vimeo-mute-bubble__unmute">
            <svg viewBox="0 0 54 54" fill="none">
              <path
                d="M29 10.5C29 9.44732 27.7392 8.921 26.6914 9.2366L14.6843 16.9211C14.6039 16.9726 14.5103 17 14.4148 17H8.5C6.567 17 5 18.567 5 20.5V33.5C5 35.433 6.567 37 8.5 37H14.4148L26.6914 44.7634C27.7392 45.079 29 44.5526 29 43.5V10.5Z"
                fill="currentColor"
              />
              <path
                d="M40.435 11.4432C41.0208 10.8575 41.9704 10.8575 42.5562 11.4432C46.5358 15.4228 49 20.9249 49 26.9996C49 33.0744 46.5358 38.5764 42.5562 42.556C41.9704 43.1418 41.0208 43.1418 40.435 42.556C39.8492 41.9702 39.8492 41.0204 40.435 40.4346C43.875 36.9946 46 32.2468 46 26.9996C46 21.7525 43.875 17.0045 40.435 13.5646C39.8492 12.9788 39.8492 12.029 40.435 11.4432Z"
                fill="currentColor"
              />
              <path
                d="M35.8388 18.162C35.253 17.5762 34.3032 17.5762 33.7174 18.162C33.1316 18.7478 33.1316 19.6975 33.7174 20.2833C35.4382 22.0041 36.5 24.377 36.5 27.0008C36.5 29.6246 35.4382 31.9976 33.7174 33.7184C33.1316 34.3042 33.1316 35.2538 33.7174 35.8396C34.3032 36.4254 35.253 36.4254 35.8388 35.8396C38.0992 33.5792 39.5 30.4522 39.5 27.0008C39.5 23.5494 38.0992 20.4224 35.8388 18.162Z"
                fill="currentColor"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* 1:1 圆角全屏电影舞台 */}
      <div
        id="top"
        ref={playerRef}
        onClick={toggleMute}
        className={`vimeo-hero ${isPlaying ? "is-playing" : "is-paused"} ${isMuted ? "is-muted" : "is-unmuted"}`}
      >
        {/* 预留本地 Showreel 视频槽位（playsInline muted loop 防 iOS 微信劫持） */}
        {profile.hero.showreelVideo ? (
          <video
            ref={videoRef}
            src={profile.hero.showreelVideo}
            poster={profile.hero.showreelPoster}
            autoPlay
            loop
            muted={isMuted}
            playsInline
            className="vimeo-hero__iframe"
          />
        ) : (
          <div className="vimeo-hero__backdrop-stage">
            <img
              src={profile.hero.showreelPoster}
              alt=""
              aria-hidden="true"
              className="vimeo-hero__poster-pan"
            />
          </div>
        )}

        <div className="vimeo-hero__fade" />

        {/* 底部居中巨型混排主标题 + 3 秒硬核成绩胶囊 */}
        <div className="home-header__title">
          <h1
            className="vimeo-hero__title"
            ref={titleRef}
            onClick={(e) => e.stopPropagation()}
          >
            <span className="vimeo-hero__word is--relative">
              <span>{profile.hero.line1Prefix}</span>
              <div className="home-header__smiley">
                <PlayfulSticker name="smiley" className="home-header__smiley-svg" />
              </div>
            </span>

            <span className="vimeo-hero__word">
              <em>{profile.hero.line1Italic}</em>
            </span>

            <span className="vimeo-hero__word">{profile.hero.line1Suffix}</span>

            <div style={{ flexBasis: "100%", height: 0 }} />

            <span className="vimeo-hero__word">{profile.hero.line2Prefix}</span>

            <span className="vimeo-hero__word is--relative">
              <div className="home-header__star">
                <div className="home-header__star-inner">
                  <PinkStarSvg className="home-header__star-svg" />
                </div>
              </div>
              <OvalUnderlineSvg className="home-header__title-line-svg" />
              <span>{profile.hero.line2Highlight}</span>
            </span>
          </h1>

          {/* 3 秒必看王静茹 4 项硬核成绩（克制单行胶囊） */}
          <div
            ref={statsRef}
            className="vimeo-hero__stats-row"
            onClick={(e) => e.stopPropagation()}
          >
            {profile.hero.quickStats.map((st) => (
              <button
                key={st.label}
                type="button"
                className="vimeo-hero__stat-pill"
                onClick={() => smoothScrollTo("#motion-card-section")}
              >
                <strong>{st.value}</strong>
                <span>{st.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* 左下角极简控制栏（播放/暂停 + 全屏 + 声音状态） */}
        <div
          className="vimeo-hero__controls"
          ref={controlsRef}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            className="vimeo-hero__btn"
            onClick={togglePlay}
            aria-label={isPlaying ? "暂停画面" : "播放画面"}
          >
            {isPlaying ? (
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M5.5 5.125H8.5C8.707 5.125 8.875 5.293 8.875 5.5V18.5C8.875 18.707 8.707 18.875 8.5 18.875H5.5C5.293 18.875 5.125 18.707 5.125 18.5V5.5C5.125 5.293 5.293 5.125 5.5 5.125Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="M15.5 5.125H18.5C18.707 5.125 18.875 5.293 18.875 5.5V18.5C18.875 18.707 18.707 18.875 18.5 18.875H15.5C15.293 18.875 15.125 18.707 15.125 18.5V5.5C15.125 5.293 15.293 5.125 15.5 5.125Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M6 12V5.201C6 4.377 6.893 3.861 7.607 4.273L19.391 11.072C20.106 11.484 20.106 12.516 19.391 12.928L7.607 19.727C6.893 20.139 6 19.623 6 18.799V12Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              </svg>
            )}
          </button>

          <button
            type="button"
            className="vimeo-hero__btn"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? "退出全屏" : "全屏观看"}
          >
            <svg viewBox="0 0 20 20" fill="none">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M2.5 3.958C2.5 3.153 3.153 2.5 3.958 2.5H6.875C7.22 2.5 7.5 2.78 7.5 3.125C7.5 3.47 7.22 3.75 6.875 3.75H3.958C3.843 3.75 3.75 3.843 3.75 3.958V6.875C3.75 7.22 3.47 7.5 3.125 7.5C2.78 7.5 2.5 7.22 2.5 6.875V3.958ZM12.5 3.125C12.5 2.78 12.78 2.5 13.125 2.5H16.042C16.847 2.5 17.5 3.153 17.5 3.958V6.875C17.5 7.22 17.22 7.5 16.875 7.5C16.53 7.5 16.25 7.22 16.25 6.875V3.958C16.25 3.843 16.157 3.75 16.042 3.75H13.125C12.78 3.75 12.5 3.47 12.5 3.125ZM3.125 12.5C3.47 12.5 3.75 12.78 3.75 13.125V16.042C3.75 16.157 3.843 16.25 3.958 16.25H6.875C7.22 16.25 7.5 16.53 7.5 16.875C7.5 17.22 7.22 17.5 6.875 17.5H3.958C3.153 17.5 2.5 16.847 2.5 16.042V13.125C2.5 12.78 2.78 12.5 3.125 12.5ZM16.875 12.5C17.22 12.5 17.5 12.78 17.5 13.125V16.042C17.5 16.847 16.847 17.5 16.042 17.5H13.125C12.78 17.5 12.5 17.22 12.5 16.875C12.5 16.53 12.78 16.25 13.125 16.25H16.042C16.157 16.25 16.25 16.157 16.25 16.042V13.125C16.25 12.78 16.53 12.5 16.875 12.5Z"
                fill="currentColor"
              />
            </svg>
          </button>

          <button
            type="button"
            className="vimeo-hero__btn md:hidden"
            onClick={toggleMute}
            aria-label={isMuted ? "开启声音" : "静音"}
          >
            {isMuted ? (
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M11 5L6 9H2V15H6L11 19V5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                <path d="M22 9L16 15M16 9L22 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M11 5L6 9H2V15H6L11 19V5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                <path d="M15.5 8.5C16.8 9.8 16.8 14.2 15.5 15.5M19 5C21.8 7.8 21.8 16.2 19 19" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </>
  );
}
