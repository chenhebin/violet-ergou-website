import fs from "node:fs";
import path from "node:path";
import { defaultProfile, ProfileConfig } from "@/data/profile";

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

/**
 * 深度合并外部 profile.json 与内置默认配置（数组以覆盖为主，对象递归合并）
 */
function deepMerge<T>(base: T, override: unknown): T {
  if (!isPlainObject(base) || !isPlainObject(override)) {
    return (override === undefined ? base : override) as T;
  }
  const result: Record<string, unknown> = { ...base };
  for (const key of Object.keys(override)) {
    const ov = override[key];
    if (ov === undefined) continue;
    const bv = result[key];
    if (isPlainObject(bv) && isPlainObject(ov)) {
      result[key] = deepMerge(bv, ov);
    } else {
      result[key] = ov;
    }
  }
  return result as T;
}

function formatChinaPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 11) {
    return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
  }
  return raw;
}

export function getDataDir(): string {
  return process.env.DATA_DIR || path.join(process.cwd(), "data");
}

function findAutoUpload(uploadsDir: string, candidates: string[]): string | undefined {
  for (const file of candidates) {
    const full = path.join(uploadsDir, file);
    if (fs.existsSync(full) && fs.statSync(full).isFile()) {
      return `/uploads/${file}`;
    }
  }
  return undefined;
}

/**
 * 服务端运行时配置加载器（支持极空间 Docker 零重建配置注入）
 *
 * 优先级（高 -> 低）：
 * 1. 容器环境变量（PROFILE_*），适合在极空间 Docker 界面直接填改基础信息
 * 2. 挂载目录 JSON（/app/data/profile.json），适合深度定制奖项/作品/摄影数组
 * 3. 自动发现约定媒体文件（/app/data/uploads/showreel.mp4、hero.jpg、wechat-qr.png、resume.pdf）
 * 4. 内置默认配置（src/data/profile.ts）
 */
export function getRuntimeProfile(): ProfileConfig {
  let merged: ProfileConfig = structuredClone(defaultProfile);

  const dataDir = getDataDir();
  const jsonPath = path.join(dataDir, "profile.json");
  const uploadsDir = path.join(dataDir, "uploads");

  // 1. 自动发现挂载目录中的约定媒体文件（放入即生效，无需改配置）
  if (fs.existsSync(uploadsDir)) {
    const autoVideo = findAutoUpload(uploadsDir, ["showreel.mp4", "showreel.webm"]);
    const autoHero = findAutoUpload(uploadsDir, ["hero.jpg", "hero.png", "hero.webp"]);
    const autoQr = findAutoUpload(uploadsDir, ["wechat-qr.png", "wechat-qr.jpg", "wechat-qr.webp"]);
    const autoResume = findAutoUpload(uploadsDir, ["resume.pdf"]);

    if (autoVideo) merged.hero.showreelVideo = autoVideo;
    if (autoHero) merged.hero.showreelPoster = autoHero;
    if (autoQr) merged.contact.wechatQrImage = autoQr;
    if (autoResume) merged.identity.resumePdfUrl = autoResume;
  }

  // 2. 加载挂载目录 profile.json 覆盖配置
  if (fs.existsSync(jsonPath)) {
    try {
      const raw = fs.readFileSync(jsonPath, "utf-8");
      const parsed = JSON.parse(raw);
      merged = deepMerge(merged, parsed);
    } catch (err) {
      console.warn(`[runtime-profile] Failed to parse ${jsonPath}, falling back to defaults:`, err);
    }
  }

  // 3. 应用环境变量（极空间 Docker UI 环境变量直填即生效）
  const env = process.env;

  if (env.PROFILE_NAME_ZH) {
    const name = env.PROFILE_NAME_ZH.trim();
    merged.identity.nameZh = name;
    merged.hero.line1Prefix = name;
    merged.meta.siteTitle = `${name} ${merged.identity.nameEn.toUpperCase()} — ${merged.identity.roleHeadline}`;
    merged.meta.blurredTabTitle = `剪辑台等你回来！🎬 — ${name}`;
    merged.contact.contactBadge = `联系${name}`;
    if (merged.contact.credits[0]) {
      merged.contact.credits[0].name = name;
    }
  }

  if (env.PROFILE_NAME_EN) {
    merged.identity.nameEn = env.PROFILE_NAME_EN.trim();
  }

  if (env.PROFILE_SITE_TITLE) {
    merged.meta.siteTitle = env.PROFILE_SITE_TITLE.trim();
  }

  if (env.PROFILE_AGE) {
    merged.identity.age = env.PROFILE_AGE.trim();
  }

  if (env.PROFILE_ROLE) {
    merged.identity.roleHeadline = env.PROFILE_ROLE.trim();
  }

  if (env.PROFILE_LOCATION) {
    const loc = env.PROFILE_LOCATION.trim();
    merged.identity.location = loc;
    merged.contact.baseLine1 = loc;
  }

  if (env.PROFILE_AVAILABILITY) {
    const av = env.PROFILE_AVAILABILITY.trim();
    merged.identity.availability = av;
    merged.contact.statusHeading = av;
  }

  if (env.PROFILE_SCHOOL) {
    merged.identity.education.school = env.PROFILE_SCHOOL.trim();
    merged.contact.baseLine2 = `${env.PROFILE_SCHOOL.trim()} · ${merged.identity.education.rank}`;
  }

  if (env.PROFILE_MAJOR) {
    merged.identity.education.major = env.PROFILE_MAJOR.trim();
  }

  if (env.PROFILE_EMAIL !== undefined) {
    merged.contact.email = env.PROFILE_EMAIL.trim();
  }

  if (env.PROFILE_PHONE !== undefined) {
    const p = env.PROFILE_PHONE.trim();
    merged.contact.phone = p;
    merged.contact.phoneDisplay = p ? formatChinaPhone(p) : "";
  }

  if (env.PROFILE_HIDE_PHONE === "true") {
    merged.contact.phone = "";
    merged.contact.phoneDisplay = "";
  }

  if (env.PROFILE_WECHAT !== undefined) {
    merged.contact.wechatId = env.PROFILE_WECHAT.trim();
  }

  if (env.PROFILE_WECHAT_QR !== undefined) {
    merged.contact.wechatQrImage = env.PROFILE_WECHAT_QR.trim();
  }

  if (env.PROFILE_HERO_VIDEO !== undefined) {
    merged.hero.showreelVideo = env.PROFILE_HERO_VIDEO.trim();
  }

  if (env.PROFILE_HERO_POSTER) {
    merged.hero.showreelPoster = env.PROFILE_HERO_POSTER.trim();
  }

  if (env.PROFILE_RESUME_PDF) {
    merged.identity.resumePdfUrl = env.PROFILE_RESUME_PDF.trim();
  }

  if (env.PROFILE_HERO_LINE1_ITALIC) {
    merged.hero.line1Italic = env.PROFILE_HERO_LINE1_ITALIC.trim();
  }
  if (env.PROFILE_HERO_LINE1_SUFFIX) {
    merged.hero.line1Suffix = env.PROFILE_HERO_LINE1_SUFFIX.trim();
  }
  if (env.PROFILE_HERO_LINE2_PREFIX) {
    merged.hero.line2Prefix = env.PROFILE_HERO_LINE2_PREFIX.trim();
  }
  if (env.PROFILE_HERO_LINE2_HIGHLIGHT) {
    merged.hero.line2Highlight = env.PROFILE_HERO_LINE2_HIGHLIGHT.trim();
  }

  return merged;
}
