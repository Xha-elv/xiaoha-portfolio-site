import type { Metadata } from "next";
import "animal-island-ui/style";
import "./globals.css";
import { AppCursor } from "@/components/app-cursor";
import { RouteLoadingOverlay } from "@/components/route-loading-overlay";

export const metadata: Metadata = {
  title: "导演作品站 Demo",
  description: "基于 Animal-Island-UI 的短视频编导作品网站。",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>
        <AppCursor>{children}</AppCursor>
        <RouteLoadingOverlay />
      </body>
    </html>
  );
}
