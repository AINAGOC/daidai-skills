import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Daidai Skills — Claude Code Skills Marketplace",
  description: "16 production-tested Claude Code skills. Free to use. Battle-tested on international sports events, iOS apps, and automated content pipelines.",
  openGraph: {
    title: "Daidai Skills",
    description: "16 production-tested Claude Code skills. Free.",
    siteName: "Daidai Skills",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className="h-full">
      <body className={`${inter.className} min-h-full flex flex-col bg-[#0f0f0f] text-[#e5e5e5]`}>
        {children}
      </body>
    </html>
  );
}
