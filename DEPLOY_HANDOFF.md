# 极空间 NAS Docker 部署交接文档（AI 执行手册）

> **交接对象**：负责 **极空间（ZSpace）NAS Docker 部署、运维与验收** 的 AI Agent  
> **项目名称**：王静茹（`jingru.`）交互式个人简历与作品集官网（`violet-ergou-website`）  
> **当前状态**：应用研发、运行时配置化改造、GitHub 源码推送、Docker Hub 双架构镜像构建与本地容器全链路验证均已完成，现交接进入 **极空间生产环境部署与验收阶段**。

---

## 一、你的任务范围与边界

### 你需要完成的工作
1. 确认目标极空间 NAS 的硬件架构（`x86_64/amd64` 或 `aarch64/arm64`）、端口规划、持久化挂载路径与外网/反代访问方式。
2. 从 Docker Hub 拉取对应架构的 `chenhebin/violet-ergou-website` 镜像并完成容器编排部署。
3. 在极空间侧完成宿主机持久化目录创建、权限检查，并按用户提供的真实信息通过 **环境变量 / 挂载目录** 注入个人资料与媒体素材（**零重建镜像**）。
4. 若用户需要域名或远程访问，配置好反向代理（含 HTTPS 与视频 Range 流式播放透传）。
5. 严格按本文「第七节：部署后验收清单」逐项自检通过后，向用户汇报访问地址、注入结果与后续换图/换视频指南。

### 明确不在本次范围（无需重复操作）
- **不要**重新修改业务前端代码或重新打包 Docker 镜像（所有个人信息、作品、奖状、首屏视频/背景、二维码与 PDF 简历均支持运行时外部注入）。
- **不要**把真实手机号、QQ 邮箱、微信号等隐私信息提交到公开 GitHub 仓库或重新打进公共 Docker 镜像。

---

## 二、已就绪交付物清单

### 1. 代码仓库
- **GitHub**：`https://github.com/chenhebin/violet-ergou-website.git`（分支 `main`，包含 `v0.2.0` 离线中文字体排版升级，提交 `812300f`+）
- **本地工作目录**：`/Users/chenhebin/Documents/violet/code/ai/二狗个人网站`
- **关键参考文件**：
  - `docker-compose.yml`：极空间可直接导入的编排模板
  - `.env.example`：环境变量模板（脱敏）
  - `config/profile.override.example.json`：深度 JSON 覆盖模板（作品/奖项/摄影）
  - `README.md`：项目运维说明

### 2. Docker Hub 镜像与架构对照（已推送并验证）
镜像仓库：`docker.io/chenhebin/violet-ergou-website`

| 镜像标签 | 架构 (`OS/Arch`) | 镜像大小 | Digest (SHA256) | 适用极空间机型 |
| --- | --- | --- | --- | --- |
| `chenhebin/violet-ergou-website:latest` | `linux/amd64` | 290 MB | `sha256:4081a8978aefa1893a045ec7d134f893a9e8312cec4003bc4b7ccbce9969a74c` | 极空间 **Z4 / Z4S / Z4Pro / Q4 / T2S / Z423** 等 x86 机型（默认推荐，指向 `0.2.0`） |
| `chenhebin/violet-ergou-website:0.2.0` | `linux/amd64` | 290 MB | `sha256:4081a8978aefa1893a045ec7d134f893a9e8312cec4003bc4b7ccbce9969a74c` | 同上（锁定 `0.2.0` 字体升级版） |
| `chenhebin/violet-ergou-website:0.2.0-amd64` | `linux/amd64` | 290 MB | `sha256:4081a8978aefa1893a045ec7d134f893a9e8312cec4003bc4b7ccbce9969a74c` | 显式 x86_64 标签 |
| `chenhebin/violet-ergou-website:0.2.0-arm64` | `linux/arm64` | 286 MB | `sha256:42ab0e09ca7270199ec4f742caa93721b092789e8e95ab5fe84ec98e6f755def` | 极空间 **Z2Pro / Q2C / Z2S** 等 ARM 机型 / Apple Silicon |

> **选型判断**：如果可以通过 SSH/终端探测极空间架构，执行 `uname -m`：`x86_64` 选 `:latest`（或 `:0.2.0-amd64`），`aarch64` / `arm64` 选 `:0.2.0-arm64`。若仅通过极空间图形界面部署，按机型对照上表选择标签即可。

---

## 三、部署前需向用户确认的信息

在动手创建容器前，请一次性向用户确认（已有默认值可由用户确认跳过）：
1. **极空间机型 / CPU 架构**：x86（Z4/Z4Pro 等）还是 ARM（Z2Pro/Q2C 等）？
2. **宿主机映射端口**：默认建议 `3080`（映射到容器 `3000`），确认该端口未被极空间其他容器占用。
3. **宿主机数据挂载目录**：默认建议 `/Docker/violet-ergou-website/data`（对应极空间文件管理中的个人空间/共享目录路径）。
4. **隐私联系方式注入策略**：
   - 是否在网页展示真实邮箱（`PROFILE_EMAIL`）、真实手机号（`PROFILE_PHONE`）、微信号（`PROFILE_WECHAT`）？
   - 若打算公网开放访问，建议询问用户是否隐藏手机号（留空 `PROFILE_PHONE` 或设 `PROFILE_HIDE_PHONE=true`）并仅展示邮箱 + 微信二维码。
   - 注：真实联系方式请直接向用户获取，或从本地未入库的 `.env.local` 读取，**切勿写入任何公开仓库**。
5. **首批外部媒体素材**：用户是否现在就准备好了首屏视频 `showreel.mp4`、首屏风景图 `hero.jpg`、微信二维码 `wechat-qr.png`、PDF 简历 `resume.pdf` 或奖状扫描图？如暂无，可先用镜像内置默认素材上线，后续随时丢进挂载目录热更新。
6. **访问方式**：仅局域网 / 极空间远程访问，还是需要接入反向代理 + 自定义域名 + HTTPS？

---

## 四、极空间容器部署规格

### 1. 容器运行核心参数
- **基础运行时**：`node:22-alpine` + Next.js 15 `standalone` 服务端动态渲染（`force-dynamic`）
- **监听地址与端口**：容器内部固定 `0.0.0.0:3000`（`PORT=3000`、`HOSTNAME=0.0.0.0`）
- **容器内运行用户**：非 root 用户 `nextjs`（**`UID=1001`, `GID=1001`**）
- **资源建议**：内存限制建议 `512MB`（常规运行约 `90MB–160MB`），CPU 1 核即可流畅运行
- **重启策略**：`unless-stopped`
- **健康检查**：内置 `HEALTHCHECK`（每 30s 请求 `http://127.0.0.1:3000/api/health`，返回 `200 {"ok":true,"service":"violet-ergou-website"}`）
- **数据目录环境变量**：`DATA_DIR=/app/data`（镜像已默认设置）

### 2. 宿主机挂载目录结构与权限要求
在极空间宿主机上提前建好以下目录结构：

```text
<极空间宿主机路径，如 /Docker/violet-ergou-website/data>/
├── profile.json           # 可选：深度覆盖作品集/奖项/摄影/技能等结构化数据
└── uploads/               # 可选：放图/放视频/二维码/PDF即热生效
    ├── showreel.mp4       # 自动替换首屏背景视频（也支持 .webm）
    ├── hero.jpg           # 自动替换首屏背景风景图（也支持 .png / .webp）
    ├── wechat-qr.png      # 自动替换联系弹窗与二维码（也支持 .jpg / .webp）
    ├── resume.pdf         # 自动替换 PDF 简历下载文件
    └── cert-*.jpg         # 自定义素材（在 profile.json 中用 /uploads/cert-*.jpg 引用）
```

> **挂载权限注意（关键）**：
> - 应用进程以 `uid=1001 / gid=1001` 运行，对 `/app/data` 仅执行**只读操作**（甚至可挂为 `:ro` 只读卷）。
> - 确保宿主机 `data/` 和 `data/uploads/` 及其内部文件具备其他用户可读权限（目录 `755`、文件 `644`，SSH 下可执行 `chmod -R a+rX <宿主机data路径>`），否则容器内 `uid=1001` 会因 `EACCES` 读不到文件。

### 3. Docker Compose 编排模板（推荐用于极空间 Compose 部署）

```yaml
services:
  violet-ergou-website:
    # x86 极空间（Z4/Z4S/Z4Pro/Q4/Z423）用 :latest 或 :0.2.0
    # ARM 极空间（Z2Pro/Q2C/Z2S）请改为 chenhebin/violet-ergou-website:0.2.0-arm64
    image: chenhebin/violet-ergou-website:latest
    container_name: violet-ergou-website
    restart: unless-stopped
    ports:
      - "3080:3000"
    environment:
      # ─── 基础信息注入（修改后重启容器生效，无需重打镜像）───
      PROFILE_NAME_ZH: "王静茹"
      PROFILE_NAME_EN: "jingru."
      PROFILE_AGE: "23岁"
      PROFILE_ROLE: "剪辑师 / 编导 / 摄影摄像与后期"
      PROFILE_LOCATION: "福建 · 厦门 / 漳州"
      PROFILE_AVAILABILITY: "开放高级编导 / 剪辑 / 摄影岗位 :)"
      PROFILE_SCHOOL: "漳州科技学院"
      PROFILE_MAJOR: "数字媒体艺术设计（大专）"
      # ─── 联系方式（向用户确认后填入；留空则前端自动隐藏手机号/微信号）───
      PROFILE_EMAIL: "<填入真实邮箱>"
      PROFILE_PHONE: "<填入真实手机号，或留空隐藏>"
      PROFILE_WECHAT: "<可选，填入微信号>"
      PROFILE_HIDE_PHONE: "false"
      # ─── 媒体路径（若已按约定名放入 uploads/ 目录，下方无需显式填写）───
      # PROFILE_HERO_VIDEO: "/uploads/showreel.mp4"
      # PROFILE_HERO_POSTER: "/uploads/hero.jpg"
      # PROFILE_WECHAT_QR: "/uploads/wechat-qr.png"
      # PROFILE_RESUME_PDF: "/uploads/resume.pdf"
      DATA_DIR: "/app/data"
    volumes:
      # 替换为极空间实际宿主机路径（支持 :ro 只读挂载）
      - /Docker/violet-ergou-website/data:/app/data:ro
```

### 4. 等效 `docker run` 命令（备选 CLI 部署）

```bash
docker run -d \
  --name violet-ergou-website \
  --restart unless-stopped \
  -p 3080:3000 \
  -e PROFILE_NAME_ZH="王静茹" \
  -e PROFILE_NAME_EN="jingru." \
  -e PROFILE_EMAIL="<填入真实邮箱>" \
  -e PROFILE_PHONE="<填入真实手机号或留空>" \
  -e PROFILE_WECHAT="<可选微信号>" \
  -e DATA_DIR="/app/data" \
  -v /Docker/violet-ergou-website/data:/app/data:ro \
  chenhebin/violet-ergou-website:latest
```

---

## 五、运行时配置注入完整协议

服务端每次请求 `/` 都会通过 `getRuntimeProfile()` 动态读取并合并配置（无静态缓存），合并优先级从高到低为：

1. **环境变量 `PROFILE_*`**（最高优先级；适合极空间 Docker UI 直接填改）
2. **挂载 JSON `/app/data/profile.json`**（深度合并：普通对象递归合并，数组整体替换；改文件后刷新网页即刻生效，**无需重启容器**）
3. **自动发现 `/app/data/uploads/` 约定文件名**（放文件后刷新网页即刻生效，**无需重启容器**）
4. **镜像内置默认值**（已内置王静茹的学历、工作履历、数据成绩、获奖记录、精选作品与风景占位图，联系方式默认脱敏）

### 1. 全部支持的环境变量清单（共 20 项）

| 环境变量 | 作用与联动说明 |
| --- | --- |
| `DATA_DIR` | 挂载数据根目录，默认 `/app/data` |
| `PROFILE_NAME_ZH` | 中文姓名；自动联动首屏第一行前缀、网页标题、切出标签页标题、联系徽标及页脚 Credits 第一项 |
| `PROFILE_NAME_EN` | 顶部导航与页脚超大艺术字标（默认 `jingru.`） |
| `PROFILE_SITE_TITLE` | 显式覆盖浏览器 `<title>`（优先级高于 `PROFILE_NAME_ZH` 自动拼接） |
| `PROFILE_AGE` | 年龄（默认 `23岁`） |
| `PROFILE_ROLE` | 核心职位定位（默认 `剪辑师 / 编导 / 摄影摄像与后期`） |
| `PROFILE_LOCATION` | 所在城市；联动页脚常驻地第一行（默认 `福建 · 厦门 / 漳州`） |
| `PROFILE_AVAILABILITY` | 求职/合作状态文案；联动页脚状态标题 |
| `PROFILE_SCHOOL` | 毕业院校；联动页脚常驻地第二行（默认 `漳州科技学院`） |
| `PROFILE_MAJOR` | 专业名称（默认 `数字媒体艺术设计（大专）`） |
| `PROFILE_EMAIL` | 联系邮箱（默认脱敏占位 `contact@example.com`） |
| `PROFILE_PHONE` | 联系电话；填入 11 位大陆手机号会自动格式化为 `xxx-xxxx-xxxx` 展示，留空则前端自动隐藏电话入口 |
| `PROFILE_HIDE_PHONE` | 设为 `true` 时强制隐藏手机号（覆盖 `PROFILE_PHONE` 与 `profile.json`） |
| `PROFILE_WECHAT` | 微信号；非空时在联系弹窗展示一键复制入口 |
| `PROFILE_WECHAT_QR` | 微信二维码图片 URL（如 `/uploads/wechat-qr.png`） |
| `PROFILE_HERO_VIDEO` | 首屏背景 Showreel 视频 URL（如 `/uploads/showreel.mp4`，置空字符串 `""` 可强制关闭视频仅显示风景图） |
| `PROFILE_HERO_POSTER` | 首屏背景风景/封面图 URL（如 `/uploads/hero.jpg`） |
| `PROFILE_RESUME_PDF` | PDF 简历下载 URL（如 `/uploads/resume.pdf`） |
| `PROFILE_HERO_LINE1_ITALIC` | 首屏大字第一行斜体高亮词 |
| `PROFILE_HERO_LINE1_SUFFIX` | 首屏大字第一行后缀 |
| `PROFILE_HERO_LINE2_PREFIX` | 首屏大字第二行前缀 |
| `PROFILE_HERO_LINE2_HIGHLIGHT` | 首屏大字第二行手绘椭圆高亮词 |

### 2. `/uploads/[...filepath]` 动态媒体服务协议
- **自动发现规则**（放在 `/app/data/uploads/` 即可自动生效，按顺序命中第一个存在的文件）：
  - 首屏视频：`showreel.mp4` > `showreel.webm`
  - 首屏背景图：`hero.jpg` > `hero.png` > `hero.webp`
  - 联系二维码：`wechat-qr.png` > `wechat-qr.jpg` > `wechat-qr.webp`
  - PDF 简历：`resume.pdf`
- **支持的 MIME 类型**：`.jpg` `.jpeg` `.png` `.webp` `.avif` `.gif` `.svg` `.mp4` `.webm` `.mov` `.pdf`
- **流式传输**：对 `video/*` 与 `application/pdf` 原生支持 `HTTP Range`（返回 `206 Partial Content` 与 `Accept-Ranges: bytes`），保证 Safari / 微信内置浏览器视频秒开与拖动进度条。
- **缓存头**：响应带 `Cache-Control: public, max-age=3600`（若覆盖替换同名图片/视频，浏览器强刷即可看到最新内容）。
- **安全校验**：严格校验 `path.resolve`，任何 `../` 越权访问均返回 `403 Forbidden`。

### 3. `/app/data/profile.json` 深度覆盖示例（可选）
如需替换奖状实拍图、作品封面/视频或摄影作品，直接在宿主机挂载目录放入 `profile.json`（只写需要覆盖的字段即可；**注意：数组字段如 `awards` / `works` / `photos` 会整组替换**，修改数组时请以 `config/profile.override.example.json` 或 `src/data/profile.ts` 完整结构为基底）：

```json
{
  "identity": {
    "location": "福建 · 厦门"
  },
  "contact": {
    "wechatId": "your_wechat_id",
    "wechatQrImage": "/uploads/wechat-qr.png"
  },
  "hero": {
    "showreelVideo": "/uploads/showreel.mp4",
    "showreelPoster": "/uploads/hero.jpg"
  }
}
```

---

## 六、反向代理与外网访问配置建议

如果用户将容器接入极空间远程访问、Nginx Proxy Manager、Lucky 或 Cloudflare Tunnel：
1. **不要缓存动态 HTML（`/`）**：由于主页采用 SSR 动态读取挂载配置，反代层不要对 `/` 开启激进整页缓存，否则更新 `profile.json` 后用户端看不到实时变化。
2. **保留 `Range` 请求头透传**：确保反代未剥离 `Range` / `Accept-Ranges` 请求与响应头，且 `proxy_buffering` 合理设置，保障 `showreel.mp4` 在移动端流式拖动正常。
3. **标准 Nginx 透传头**：转发 `Host`、`X-Real-IP`、`X-Forwarded-For`、`X-Forwarded-Proto`。
4. **公网隐私建议**：如果准备对外网公开分享，建议优先关闭或留空 `PROFILE_PHONE`，保留邮箱和微信号/二维码即可。

---

## 七、部署后自动化验收清单（交付前必须逐项验证）

请部署完成后，按以下 6 项执行实测并把结果汇总反馈给用户（将 `HOST:3080` 替换为实际极空间 IP 与端口）：

```bash
# 1. 容器运行状态与健康状态（预期：Up ... (healthy)）
docker ps --filter name=violet-ergou-website

# 2. 健康检查接口（预期：HTTP 200 且 {"ok":true,"service":"violet-ergou-website"}）
curl -fsS http://<HOST>:3080/api/health

# 3. 首页 SSR 渲染与注入生效检查（预期：HTTP 200，命中注入的姓名与联系方式）
curl -fsS http://<HOST>:3080/ | grep -E "王静茹|<你注入的邮箱或微信号>"

# 4. （如已放入 uploads/hero.jpg 或测试图）媒体分发检查（预期：HTTP 200 + 正确 Content-Type）
curl -sS -o /dev/null -w "%{http_code} %{content_type}\n" http://<HOST>:3080/uploads/hero.jpg

# 5. （如已放入 uploads/showreel.mp4）视频 Range 206 流式播放检查（预期：HTTP 206）
curl -sS -o /dev/null -w "%{http_code}\n" -H "Range: bytes=0-15" http://<HOST>:3080/uploads/showreel.mp4

# 6. 路径穿越防护检查（预期：HTTP 403）
curl -sS --path-as-is -o /dev/null -w "%{http_code}\n" "http://<HOST>:3080/uploads/..%2Fprofile.json"
```

### 人工 / 浏览器核对点
- 打开首页，确认 **开场橙/绿笔刷涂鸦转场动画** 正常播放，左上角 `work` 橙色五角星标与右上角单个联系图标对称呈现。
- 向下滚动确认 **成绩甩卡**、**精选作品弹窗**、**5 色扇形荣誉卡片（点击展开证书灯箱）**、**双列纵向跑马灯** 与 **皇家蓝物理贴纸页脚** 均渲染正常。
- 点击右上角联系图标与页脚联系入口，确认注入的邮箱/电话/微信二维码/一键复制功能生效。

---

## 八、常见故障排查速查

| 现象 | 根因 | 处理方案 |
| --- | --- | --- |
| 容器反复重启并报 `exec format error` | 拉取了与极空间 CPU 架构不匹配的镜像标签 | x86 极空间改用 `:latest` / `:0.2.0-amd64`；ARM 极空间改用 `:0.2.0-arm64` |
| 挂载了 `profile.json` 或 `uploads/` 但页面未生效 | ① 宿主机目录对 `uid=1001` 无读权限；② `profile.json` 存在语法错误；③ 同名图片被浏览器缓存 1 小时 | ① 检查 `docker logs violet-ergou-website` 是否出现 `[runtime-profile] Failed to parse`；② 宿主机执行 `chmod -R a+rX <data路径>`；③ 浏览器强制刷新 (`Cmd/Ctrl+Shift+R`) |
| 改了极空间环境变量但页面没变 | 环境变量仅在容器启动时注入进程 | 在极空间重启容器即可生效（无需重拉镜像） |
| 极空间拉取 Docker Hub 镜像缓慢或超时 | 国内网络直连 Docker Hub 受限 | 在极空间 Docker 设置中启用镜像加速或代理后重新拉取 `chenhebin/violet-ergou-website:<tag>` |
| 手机微信/Safari 打开首屏视频无法拖动或卡顿 | 反代层未透传 `Range` 头或视频编码非 H.264 + `faststart` | 确认反代透传 `Range`，并用 `ffmpeg -i in.mp4 -c:v libx264 -movflags +faststart out.mp4` 封装 MP4 |
