# 王静茹（WANG JINGRU）交互式个人简历官网

> 1:1 复刻 Awwwards SOTD 开场笔刷涂鸦动画、暖米白大画幅质感、GSAP `InertiaPlugin` 物理甩卡、5 色扇形荣誉档案卡、双列纵向跑马灯与皇家蓝物理贴纸页脚。支持 **Docker 镜像化部署（适配极空间 NAS）** 与 **零重建运行时配置注入**。

---

## 一、本地开发启动

```bash
# 1. 复制本地环境变量（填入真实手机号 / 邮箱，.env.local 已被 gitignore）
cp .env.example .env.local

# 2. 安装依赖并启动
npm install
npm run dev
```

---

## 二、极空间 NAS Docker 部署（零重建热更新配置）

镜像仓库：`chenhebin/violet-ergou-website`
- x86 极空间（Z4 / Z4S / Z4Pro / Q4 / T2S / Z423）：直接拉取 `chenhebin/violet-ergou-website:latest` 或 `:0.2.0`（`linux/amd64`）
- ARM 极空间（Z2Pro / Q2C / Z2S）：拉取 `chenhebin/violet-ergou-website:0.2.0-arm64`（`linux/arm64`）

> **隐私保护说明**：为避免推送到 Docker Hub 公开仓库时泄露真实手机号与邮箱，镜像默认仅内置脱敏占位；部署到极空间时通过 **环境变量** 或 **挂载目录 `/app/data/profile.json`** 运行时注入即可，无需重新打包镜像！

### 1. 极空间 Docker Compose / 容器配置

可直接使用根目录的 `docker-compose.yml`，或在极空间 Docker 图形界面按以下参数创建容器：

- **端口映射**：容器端口 `3000` → 宿主机端口（例如 `3080`）
- **存储卷挂载**：极空间文件夹（如 `/Docker/violet-ergou-website/data`）→ 容器路径 `/app/data`
- **常用环境变量**（在极空间容器「环境变量」里直接增改）：

| 环境变量 | 说明 | 示例值 |
| --- | --- | --- |
| `PROFILE_NAME_ZH` | 中文姓名（联动首屏大字/网页标题/页脚） | `王静茹` |
| `PROFILE_NAME_EN` | 顶部与页脚艺术字标 | `jingru.` |
| `PROFILE_AGE` | 年龄 | `23岁` |
| `PROFILE_ROLE` | 核心职位定位 | `剪辑师 / 编导 / 摄影摄像与后期` |
| `PROFILE_LOCATION` | 所在城市 | `福建 · 厦门 / 漳州` |
| `PROFILE_AVAILABILITY` | 求职/合作状态文案 | `开放高级编导 / 剪辑 / 摄影岗位 :)` |
| `PROFILE_SCHOOL` | 毕业院校 | `漳州科技学院` |
| `PROFILE_MAJOR` | 专业 | `数字媒体艺术设计（大专）` |
| `PROFILE_EMAIL` | 联系邮箱 | `your-email@example.com` |
| `PROFILE_PHONE` | 联系电话（留空自动隐藏） | `13800000000` |
| `PROFILE_WECHAT` | 微信号（可选，填了自动展示复制入口） | `your_wechat_id` |
| `PROFILE_HIDE_PHONE` | 设为 `true` 强制隐藏手机号 | `false` |
| `PROFILE_HERO_VIDEO` | 首屏 Showreel 视频路径 | `/uploads/showreel.mp4` |
| `PROFILE_HERO_POSTER` | 首屏风景/封面图路径 | `/uploads/hero.jpg` |
| `PROFILE_WECHAT_QR` | 微信二维码图片路径 | `/uploads/wechat-qr.png` |
| `PROFILE_RESUME_PDF` | PDF 简历下载路径 | `/uploads/resume.pdf` |

### 2. 零配置放图/放视频自动生效（极空间最省心用法）

在极空间挂载的 `data/uploads/` 文件夹里直接丢入以下命名文件，**刷新网页立刻生效（无需改任何配置）**：

- `data/uploads/showreel.mp4` → 自动作为首屏动态背景视频（支持 Safari / 微信 HTTP Range 拖动播放）
- `data/uploads/hero.jpg`（或 `.png` / `.webp`）→ 自动替换首屏风景背景图
- `data/uploads/wechat-qr.png`（或 `.jpg`）→ 自动替换右上角与弹窗里的联系二维码
- `data/uploads/resume.pdf` → 自动替换下载的 PDF 简历文件

### 3. 深度定制作品/奖项/摄影（JSON 覆盖）

如需修改奖项扫描图、作品集卡片或摄影照片，把 `config/profile.override.example.json` 复制到极空间挂载目录并重命名为 **`data/profile.json`**，按需填写覆盖字段（例如 `"certificateImage": "/uploads/cert-1.jpg"`），刷新浏览器即刻生效。

---

## 三、本地构建与推送到 Docker Hub

```bash
# 1. 构建并同时推送多架构镜像（兼容 x86 极空间 Z4Pro 与 ARM 极空间 Z2Pro）
docker buildx build \
  --platform linux/amd64,linux/arm64 \
  -t chenhebin/violet-ergou-website:0.2.0 \
  -t chenhebin/violet-ergou-website:latest \
  --push .

# 2. 若仅需推送单架构（如 x86_64 极空间 Z4/Z4S/Z4Pro/Q4）
docker buildx build \
  --platform linux/amd64 \
  -t chenhebin/violet-ergou-website:0.2.0 \
  -t chenhebin/violet-ergou-website:latest \
  --push .
```
