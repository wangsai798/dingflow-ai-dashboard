import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "DingFlow AI | AI Transformation Dashboard",
  description: "面向 ToB 客户演示的企业 AI 转型展示平台与钉钉 AI 工作助手 Demo"
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
