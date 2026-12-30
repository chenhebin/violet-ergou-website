"use client";

import React from "react";

/**
 * 100% 原创矢量图形、星芒有机色块与双色手绘剪影贴纸库
 * 严格遵循无生硬黑框的双色扁平手绘剪影风，匹配 Awwwards SOTD 轻盈、尖锐、有机的杂志视觉质感，
 * 且 100% 自主绘制，零任何原品牌商标/Logo/贴纸版权残留。
 */

/** 顶部导航 & 开场涂鸦中心个人艺术字标（支持通过 PROFILE_NAME_EN 动态配置） */
export function JingruWordmark({
  className = "",
  text = "jingru.",
}: {
  className?: string;
  text?: string;
}) {
  const hasDot = text.endsWith(".");
  const mainText = hasDot ? text.slice(0, -1) : text;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 460 118"
      fill="none"
      className={className}
      aria-label={text}
    >
      <text
        x="230"
        y="86"
        textAnchor="middle"
        fill="currentColor"
        style={{
          fontFamily: "'Epilogue', 'PingFang SC', sans-serif",
          fontWeight: 900,
          fontStyle: "italic",
          fontSize: "90px",
          letterSpacing: "-5px",
        }}
      >
        {mainText}
        {hasDot && <tspan fill="#f0befa">.</tspan>}
      </text>
      <path
        d="M84 103C172 95 278 93 376 101"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        opacity="0.72"
      />
    </svg>
  );
}

/** 页脚巨型通栏纯白艺术字标（支持通过 PROFILE_NAME_EN 动态配置） */
export function FooterGiantWordmark({
  className = "",
  text = "jingru.",
}: {
  className?: string;
  text?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="100%"
      viewBox="0 0 1368 304"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <text
        x="684"
        y="256"
        textAnchor="middle"
        fill="currentColor"
        style={{
          fontFamily: "'Epilogue', 'PingFang SC', sans-serif",
          fontWeight: 900,
          fontStyle: "italic",
          fontSize: "294px",
          letterSpacing: "-18px",
        }}
      >
        {text}
      </text>
    </svg>
  );
}

/**
 * 左上角 Navbar 标志性「尖角五芒星溅射橙色图形」（#F5693C）
 * 呼应图 1：修长内凹尖角星芒，不再是圆饼，文字左半边自然叠压于星芒上方
 */
export function WorkBlobSvg({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M23.5 1.8C25.4 9.6 31.2 14.8 39.2 15.1C46.5 15.4 53.8 12.1 61.6 8.2C56.3 15.6 52.8 22.8 53.3 31.4C53.7 38.7 57.1 45.2 61.2 51.8C51.6 48.2 43.2 47.4 34.4 48.5C26.7 49.5 20.1 53.3 14.6 58.6C15.9 50.8 15.3 43.6 11.4 38.6C8.6 35 4.6 34.3 0.8 33.8C7.6 30.8 13.4 26.2 17.5 19.6C20.9 14.2 22.1 8.1 23.5 1.8Z"
        fill="#F5693C"
      />
    </svg>
  );
}

/** 右上角手绘有机聊天气泡图标（替代细线图标，契合手绘视觉语言） */
export function ContactBubbleIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 34 34" fill="none" className={className} aria-hidden="true">
      <path
        d="M17.4 2.5C25.8 2.3 32.1 8.3 31.8 16.5C31.5 24.4 25.1 30.2 17.1 30.1C14.1 30 11.4 29.2 9.1 28.2L3.4 30.7C2.4 31.1 1.5 30.1 1.9 29.1L4.2 23.6C2.8 21.3 2.1 18.6 2.2 15.8C2.5 8.2 9.2 2.7 17.4 2.5Z"
        fill="currentColor"
      />
      <circle cx="11.5" cy="16.5" r="2.2" fill="#0a0a0a" opacity="0.72" />
      <circle cx="17.2" cy="16.5" r="2.2" fill="#0a0a0a" opacity="0.72" />
      <circle cx="22.9" cy="16.5" r="2.2" fill="#0a0a0a" opacity="0.72" />
    </svg>
  );
}

/** 首屏静音/有声弹性跟随气泡：尖角六芒有机溅射星芒（#e6fab9） */
export function MuteBubbleBlobSvg({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 166 170"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M79 4C86 24 101 34 123 39C138 42 151 43 163 44C152 60 148 77 151 97C153 108 156 117 157 124C138 121 121 122 106 131C93 139 85 151 80 167C72 150 61 136 44 127C30 119 16 116 3 114C12 102 15 88 12 73C10 67 6 63 3 60C24 61 42 56 56 44C69 33 75 19 79 4Z"
        fill="#e6fab9"
      />
    </svg>
  );
}

/** MotionCards 背后标志性多瓣有机泼墨花朵蓝块（#82A0FF + 左下两笔黑色手绘动感短线） */
export function MotionCardBlobSvg({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 530 526"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M286 8C314 7 322 46 312 96C305 132 292 164 286 190C336 174 396 158 452 170C498 180 528 206 524 238C518 274 468 296 408 308C374 315 348 317 338 322C368 350 398 388 392 436C385 492 336 524 284 522C228 520 184 476 170 422C164 396 164 374 162 362C134 388 86 434 44 432C14 430 14 392 34 362C52 334 80 314 102 298C56 302 6 298 2 270C-2 246 42 230 96 230C118 230 136 232 146 232C118 196 80 148 84 106C88 76 120 90 148 122C164 140 176 164 186 184C198 126 218 54 252 22C264 11 275 8 286 8Z"
        fill="#82A0FF"
      />
      <path
        d="M179 394C163 399 149 407 138 419"
        stroke="#111111"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M185 408C177 415 171 423 167 433"
        stroke="#111111"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** DoubleMarquee 左侧背后的多瓣有机蓝块（1:1 对齐原站 #82A0FF） */
export function MarqueeBlobSvg({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 410 474"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M176 8C208 6 218 68 216 128C242 94 274 48 300 58C322 66 286 120 272 144C316 122 378 118 398 156C416 192 394 252 352 292C332 311 306 320 286 324C302 362 296 410 256 442C212 476 146 482 114 456C90 436 100 398 112 368C76 382 28 380 10 342C-8 304 8 242 46 206C76 178 114 188 138 202C120 156 112 94 128 48C138 20 156 9 176 8Z"
        fill="#82A0FF"
      />
    </svg>
  );
}

/** 首屏极简无描边 4 角粉紫星芒（1:1 对齐 pink-star.svg） */
export function PinkStarSvg({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 113 113" fill="none" className={className} aria-hidden="true">
      <path
        d="M56.5 1L61 52L112 56.5L61 61L56.5 112L52 61L1 56.5L52 52L56.5 1Z"
        fill="#F0BEFA"
      />
    </svg>
  );
}

/** 首屏极细手绘椭圆白圈（1:1 对齐 stroke-width="2" 轻盈手绘感） */
export function OvalUnderlineSvg({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 608 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        className="home-header__title-line-path"
        d="M322 98C232 98 140 94 58 80C31 76 3 69 2 58C1 50 14 43 29 37C62 25 104 18 146 13C228 3 317 -1 403 3C456 5 510 10 555 20C581 26 606 35 606 47C606 54 597 60 584 65C571 70 555 73 538 76C463 88 379 90 297 91"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** 页脚厚实白色手绘感社交/平台图标（替代细边胶囊，1:1 契合 50px 抖动图标风） */
export function SocialPlatformIcon({ kind }: { kind: "douyin" | "xhs" | "bili" | "xianyu" }) {
  switch (kind) {
    case "douyin":
      return (
        <svg viewBox="0 0 40 40" fill="none" data-wiggle-target="" aria-hidden="true">
          <rect x="4" y="4" width="32" height="32" rx="11" fill="currentColor" />
          <path
            d="M22.5 11V23.2C22.5 26 20.3 28.2 17.5 28.2C14.8 28.2 12.8 26.2 12.8 23.6C12.8 21 14.9 19 17.6 19C18.2 19 18.7 19.1 19.2 19.3V22.4C18.8 22.2 18.3 22 17.7 22C16.5 22 15.6 22.8 15.6 23.8C15.6 24.9 16.5 25.6 17.6 25.6C18.8 25.6 19.6 24.7 19.6 23.1V11H22.5ZM22.5 11C23.1 14 25.1 15.9 28 16.2V19.1C25.8 19 23.8 18.1 22.5 16.7V11Z"
            fill="#4b69f0"
          />
        </svg>
      );
    case "xhs":
      return (
        <svg viewBox="0 0 40 40" fill="none" data-wiggle-target="" aria-hidden="true">
          <rect x="4" y="4" width="32" height="32" rx="11" fill="currentColor" />
          <text
            x="20"
            y="24.5"
            textAnchor="middle"
            fill="#4b69f0"
            fontSize="13.5"
            fontWeight="900"
            fontFamily="PingFang SC, sans-serif"
          >
            小红
          </text>
        </svg>
      );
    case "bili":
      return (
        <svg viewBox="0 0 40 40" fill="none" data-wiggle-target="" aria-hidden="true">
          <rect x="4" y="4" width="32" height="32" rx="11" fill="currentColor" />
          <path d="M14 11L17.2 14.5M26 11L22.8 14.5" stroke="#4b69f0" strokeWidth="2.4" strokeLinecap="round" />
          <rect x="10.5" y="14.5" width="19" height="14" rx="4" stroke="#4b69f0" strokeWidth="2.4" />
          <circle cx="16.2" cy="21.3" r="1.7" fill="#4b69f0" />
          <circle cx="23.8" cy="21.3" r="1.7" fill="#4b69f0" />
        </svg>
      );
    case "xianyu":
      return (
        <svg viewBox="0 0 40 40" fill="none" data-wiggle-target="" aria-hidden="true">
          <rect x="4" y="4" width="32" height="32" rx="11" fill="currentColor" />
          <text
            x="20"
            y="24.5"
            textAnchor="middle"
            fill="#4b69f0"
            fontSize="13.5"
            fontWeight="900"
            fontFamily="PingFang SC, sans-serif"
          >
            闲鱼
          </text>
        </svg>
      );
  }
}

export type PlayfulStickerName =
  | "clapper"
  | "camera"
  | "trophy"
  | "sparkle"
  | "phone"
  | "smiley"
  | "hands"
  | "top1"
  | "boom"
  | "cursor"
  | "scissors";

/**
 * 100% 原创「双色手绘剪影风」趣味贴纸（无粗黑几何边框，匹配原站高级松弛涂鸦质感）
 */
export function PlayfulSticker({
  name,
  className = "",
}: {
  name: PlayfulStickerName;
  className?: string;
}) {
  switch (name) {
    /* 浅蓝圆底 + 青柠手绘笑脸（呼应原站 smiley-face 双色手绘质感） */
    case "smiley":
      return (
        <svg viewBox="0 0 112 112" fill="none" className={className} aria-hidden="true">
          <path
            d="M58 4C87 2 110 25 109 55C108 86 85 110 54 109C23 108 2 84 4 53C6 22 29 6 58 4Z"
            fill="#82A0FF"
          />
          <circle cx="56" cy="56" r="42" stroke="#E6FAB9" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="248 16" />
          <ellipse cx="43" cy="43" rx="4.5" ry="9" fill="#E6FAB9" transform="rotate(-6 43 43)" />
          <ellipse cx="67" cy="43" rx="4.5" ry="9" fill="#E6FAB9" transform="rotate(6 67 43)" />
          <path
            d="M27 58C31 76 44 85 57 85C71 85 83 75 86 60"
            stroke="#E6FAB9"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          <path d="M22 57L32 54M81 56L91 61" stroke="#E6FAB9" strokeWidth="3.4" strokeLinecap="round" />
        </svg>
      );

    /* 深炭灰有机轮廓 + 暖米白复古电影相机手绘线稿 */
    case "camera":
      return (
        <svg viewBox="0 0 156 140" fill="none" className={className} aria-hidden="true">
          <path
            d="M36 16C54 8 74 14 90 26C112 30 140 42 150 68C158 92 146 124 122 132C94 140 58 128 36 116C12 104 2 82 6 60C10 38 18 24 36 16Z"
            fill="#2D2D2D"
          />
          <rect
            x="30"
            y="48"
            width="96"
            height="62"
            rx="16"
            transform="rotate(8 78 79)"
            stroke="#F0EBE6"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path d="M58 43L66 28L92 32L96 47" stroke="#F0EBE6" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="77" cy="79" r="19" stroke="#F0EBE6" strokeWidth="4" />
          <circle cx="77" cy="79" r="8" fill="#F0EBE6" />
          <circle cx="109" cy="66" r="4.5" fill="#E6FAB9" />
          <path d="M22 40L32 45M26 24L38 35M46 18L50 30" stroke="#F0EBE6" strokeWidth="3.4" strokeLinecap="round" />
        </svg>
      );

    /* 柔粉有机云底 + 酒红手绘奖杯与星光 */
    case "trophy":
      return (
        <svg viewBox="0 0 130 134" fill="none" className={className} aria-hidden="true">
          <path
            d="M62 6C94 4 122 26 124 62C126 98 98 128 64 128C30 128 6 102 6 66C6 30 30 8 62 6Z"
            fill="#F0BEFA"
          />
          <path
            d="M42 36H88V57C88 71 78 82 65 82C52 82 42 71 42 57V36Z"
            stroke="#A0325A"
            strokeWidth="4.2"
            strokeLinejoin="round"
          />
          <path d="M42 45H29C29 59 34 66 44 66M88 45H101C101 59 96 66 86 66" stroke="#A0325A" strokeWidth="4.2" strokeLinecap="round" />
          <path d="M65 82V98M48 99H82" stroke="#A0325A" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M65 47L68 54L75 55L70 60L71 67L65 63L59 67L60 60L55 55L62 54L65 47Z" fill="#A0325A" />
        </svg>
      );

    /* 森林绿有机底 + 青柠手绘场记板 */
    case "clapper":
      return (
        <svg viewBox="0 0 136 124" fill="none" className={className} aria-hidden="true">
          <path
            d="M68 6C104 4 132 28 130 64C128 100 100 120 64 118C28 116 4 94 6 58C8 22 32 8 68 6Z"
            fill="#29725F"
          />
          <rect x="30" y="50" width="76" height="46" rx="9" stroke="#E6FAB9" strokeWidth="4" />
          <path d="M29 44L103 31L106 46L32 52L29 44Z" stroke="#E6FAB9" strokeWidth="4" strokeLinejoin="round" />
          <path d="M47 41L53 49M68 38L74 47M88 35L94 45" stroke="#E6FAB9" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M44 68H92M44 80H72" stroke="#E6FAB9" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    /* 柔和淡粉底 + 皇家蓝手绘剪刀手 / 剪辑台 */
    case "scissors":
      return (
        <svg viewBox="0 0 134 126" fill="none" className={className} aria-hidden="true">
          <path
            d="M70 8C104 10 130 34 128 66C126 98 98 122 64 120C30 118 4 94 6 62C8 30 36 6 70 8Z"
            fill="#FFE1F0"
          />
          <circle cx="44" cy="46" r="12" stroke="#4B69F0" strokeWidth="4.2" />
          <circle cx="44" cy="80" r="12" stroke="#4B69F0" strokeWidth="4.2" />
          <path d="M55 51L100 78M55 75L100 46" stroke="#4B69F0" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="72" cy="63" r="3.5" fill="#4B69F0" />
        </svg>
      );

    /* 淡粉有机底 + 皇家蓝手绘竖屏短视频手机 */
    case "phone":
      return (
        <svg viewBox="0 0 112 146" fill="none" className={className} aria-hidden="true">
          <path
            d="M58 6C88 8 108 32 106 74C104 116 84 142 54 140C24 138 4 114 6 72C8 30 28 4 58 6Z"
            fill="#FFE1F0"
          />
          <rect x="29" y="22" width="54" height="102" rx="14" stroke="#4B69F0" strokeWidth="4.2" />
          <path d="M48 58L70 72L48 86V58Z" stroke="#4B69F0" strokeWidth="4" strokeLinejoin="round" />
          <path d="M47 110H65" stroke="#4B69F0" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    /* 青柠有机星芒底 + 深炭灰 TOP1 徽章 */
    case "sparkle":
      return (
        <svg viewBox="0 0 130 130" fill="none" className={className} aria-hidden="true">
          <path
            d="M65 5C73 28 89 35 113 30C102 52 105 68 124 85C99 88 86 99 82 124C64 108 48 107 26 118C32 94 25 79 6 65C29 57 38 42 36 17C54 29 61 24 65 5Z"
            fill="#E6FAB9"
          />
          <text x="65" y="73" textAnchor="middle" fill="#1A1A1A" fontSize="26" fontWeight="900" fontFamily="Epilogue, sans-serif">
            TOP1
          </text>
        </svg>
      );

    /* 森林绿有机爱心手势贴纸 */
    case "hands":
      return (
        <svg viewBox="0 0 144 106" fill="none" className={className} aria-hidden="true">
          <path
            d="M72 8C110 6 138 26 138 54C138 82 110 100 72 98C34 96 6 80 6 52C6 24 34 10 72 8Z"
            fill="#29725F"
          />
          <path
            d="M72 78C72 78 40 59 40 42C40 32 48 26 56 26C63 26 68 30 72 35C76 30 81 26 88 26C96 26 104 32 104 42C104 59 72 78 72 78Z"
            stroke="#E6FAB9"
            strokeWidth="4.2"
            strokeLinejoin="round"
          />
          <path d="M54 44C56 39 61 38 65 40" stroke="#E6FAB9" strokeWidth="3.2" strokeLinecap="round" />
        </svg>
      );

    /* 明橙手绘爆炸星芒底 + 暖米白 800W+ */
    case "top1":
      return (
        <svg viewBox="0 0 156 136" fill="none" className={className} aria-hidden="true">
          <path
            d="M78 4C88 26 112 34 146 28C134 52 134 74 148 92C122 98 112 114 114 130C92 116 74 116 54 132C50 112 36 106 16 114C24 94 18 78 4 68C28 60 44 48 54 24C64 16 72 10 78 4Z"
            fill="#F5693C"
          />
          <text
            x="78"
            y="74"
            textAnchor="middle"
            fill="#F0EBE6"
            fontSize="28"
            fontWeight="900"
            fontFamily="Epilogue, sans-serif"
            transform="rotate(-7 78 70)"
          >
            800W+
          </text>
          <path d="M40 88C64 82 92 80 116 84" stroke="#F0EBE6" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    /* 酒红手绘爆炸星芒底 + 暖米白 5000W */
    case "boom":
      return (
        <svg viewBox="0 0 160 138" fill="none" className={className} aria-hidden="true">
          <path
            d="M80 6C92 26 116 32 152 28C136 52 138 74 150 96C124 102 114 116 116 132C94 118 74 118 54 132C52 114 38 106 14 114C24 94 16 78 4 66C30 58 48 46 58 22C66 14 74 10 80 6Z"
            fill="#F5693C"
          />
          <text
            x="80"
            y="78"
            textAnchor="middle"
            fill="#F0EBE6"
            fontSize="27"
            fontWeight="900"
            fontFamily="Epilogue, sans-serif"
            transform="rotate(-6 80 74)"
          >
            5000W
          </text>
        </svg>
      );

    case "cursor":
      return (
        <svg viewBox="0 0 120 130" fill="none" className={className} aria-hidden="true">
          <path
            d="M62 8C94 10 114 36 112 68C110 100 86 122 54 120C22 118 4 94 6 62C8 30 30 6 62 8Z"
            fill="#FFE1F0"
          />
          <path
            d="M36 30L86 64L59 71L49 98L36 30Z"
            stroke="#4B69F0"
            strokeWidth="4.2"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}
