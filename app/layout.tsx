import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "奶茶贴贴｜把今天的甜变成贴纸",
  description: "记录每一杯奶茶，生成属于你的奶茶贴纸收藏册。",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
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
