import type { Metadata, Viewport } from "next";
import "./globals.css";
import { getRuntimeProfile } from "@/lib/runtime-profile";

export async function generateMetadata(): Promise<Metadata> {
  const runtimeProfile = getRuntimeProfile();
  return {
    title: runtimeProfile.meta.siteTitle,
    description: runtimeProfile.meta.description,
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f0ebe6",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
