import type { Metadata, Viewport } from "next";
import { Patrick_Hand, Kalam } from "next/font/google";
import "./globals.css";
import DoodleBackground from "@/components/DoodleBackground";
import SoundToggle from "@/components/SoundToggle";

const patrickHand = Patrick_Hand({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-patrick",
  display: "swap",
});

const kalam = Kalam({
  weight: ["300", "400", "700"],
  subsets: ["latin"],
  variable: "--font-kalam",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hungry Cat · 今天吃什么",
  description: "让饥饿的小猫帮你决定今天去哪里吃饭",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Hungry Cat",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#fffdf7",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body
        className={`${patrickHand.variable} ${kalam.variable} antialiased`}
        style={{
          fontFamily:
            'var(--font-patrick), "Comic Sans MS", var(--font-kalam), Kalam, system-ui, sans-serif',
        }}
      >
        <DoodleBackground />
        <SoundToggle />
        <main className="relative z-10 min-h-dvh">{children}</main>
      </body>
    </html>
  );
}
