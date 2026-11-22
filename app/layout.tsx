import type { Metadata, Viewport } from "next";
import { Anton, Inter, Patrick_Hand } from "next/font/google";
import { LanguageProvider } from "@/lib/i18n";
import "./globals.css";
// CSS khuyến nghị của Lenis (ép html/body về height:auto, xử lý [data-lenis-prevent]...).
// Thiếu file này thì `h-full` trên <html> làm Lenis tính sai chiều cao và cuộn bị kẹt.
import "lenis/dist/lenis.css";

// Chữ poster đậm cho tiêu đề (có dấu tiếng Việt)
const anton = Anton({
  weight: "400",
  variable: "--nf-anton",
  subsets: ["latin", "latin-ext", "vietnamese"],
  display: "swap",
});

// Chữ viết tay cho ghi chú lề
const hand = Patrick_Hand({
  weight: "400",
  variable: "--nf-hand",
  subsets: ["latin", "latin-ext", "vietnamese"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "vietnamese"],
});

export const metadata: Metadata = {
  title: "Truong Lam Kiet · AI Commercial Video Creator",
  description:
    "Truong Lam Kiet, AI commercial video creator and digital marketer in Ho Chi Minh City. AI films with consistent characters, AI product videos and UGC ads made with generative AI and a Claude MCP + Blender 3D workflow. Digital Marketing, Van Lang University.",
};

export const viewport: Viewport = {
  themeColor: "#0b0b0b",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${anton.variable} ${hand.variable} ${inter.variable} antialiased`}>
      <body className="bg-comic-ink text-comic-ink">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
