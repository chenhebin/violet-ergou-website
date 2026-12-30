import fs from "node:fs";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { getDataDir } from "@/lib/runtime-profile";

const MIME_MAP: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".mov": "video/quicktime",
  ".pdf": "application/pdf",
};

/**
 * 动态挂载媒体分发路由：`/uploads/...` -> `${DATA_DIR}/uploads/...`
 * - 支持极空间 Docker 挂载目录随时替换视频、奖状、作品图、摄影原片、微信二维码与 PDF 简历
 * - 支持 HTTP Range (206 Partial Content)，确保 MP4 视频在 iOS / 微信浏览器流畅拖动与播放
 */
export async function GET(
  request: NextRequest,
  context: { params: Promise<{ filepath: string[] }> }
) {
  const { filepath } = await context.params;
  if (!filepath || filepath.length === 0) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const uploadsRoot = path.resolve(getDataDir(), "uploads");
  const targetPath = path.resolve(uploadsRoot, ...filepath);

  // 严格防路径穿越
  if (targetPath !== uploadsRoot && !targetPath.startsWith(uploadsRoot + path.sep)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  if (!fs.existsSync(targetPath)) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const stat = fs.statSync(targetPath);
  if (!stat.isFile()) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const ext = path.extname(targetPath).toLowerCase();
  const contentType = MIME_MAP[ext] || "application/octet-stream";
  const fileSize = stat.size;
  const rangeHeader = request.headers.get("range");

  if (rangeHeader && (contentType.startsWith("video/") || contentType === "application/pdf")) {
    const match = /bytes=(\d*)-(\d*)/.exec(rangeHeader);
    if (match) {
      const start = match[1] ? parseInt(match[1], 10) : 0;
      const end = match[2] ? Math.min(parseInt(match[2], 10), fileSize - 1) : fileSize - 1;
      if (start >= fileSize || start > end) {
        return new NextResponse(null, {
          status: 416,
          headers: { "Content-Range": `bytes */${fileSize}` },
        });
      }
      const chunkSize = end - start + 1;
      const stream = fs.createReadStream(targetPath, { start, end });
      const webStream = new ReadableStream({
        start(controller) {
          stream.on("data", (chunk) => controller.enqueue(chunk));
          stream.on("end", () => controller.close());
          stream.on("error", (err) => controller.error(err));
        },
        cancel() {
          stream.destroy();
        },
      });
      return new NextResponse(webStream, {
        status: 206,
        headers: {
          "Content-Range": `bytes ${start}-${end}/${fileSize}`,
          "Accept-Ranges": "bytes",
          "Content-Length": String(chunkSize),
          "Content-Type": contentType,
          "Cache-Control": "public, max-age=3600",
        },
      });
    }
  }

  const buffer = fs.readFileSync(targetPath);
  return new NextResponse(buffer, {
    status: 200,
    headers: {
      "Content-Type": contentType,
      "Content-Length": String(fileSize),
      "Accept-Ranges": "bytes",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
