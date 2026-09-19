import { Bricolage_Grotesque } from "next/font/google";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { CursorGlow } from "@/components/ui/CursorGlow";
import { AuroraBackground } from "@/components/ui/AuroraBackground";
import { LanguageBar } from "@/components/layout/LanguageBar";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin", "vietnamese"],
});

/**
 * Layout của các trang "classic" (giao diện sáng cũ, hiện còn /ket-noi).
 * Trang chủ mới (graphic novel WebGL) không dùng layout này nên không phải nạp
 * Aurora, con trỏ phát sáng hay font Bricolage.
 */
export default function ClassicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${bricolage.variable} classic flex min-h-screen flex-col bg-oat font-sans text-ink`}>
      <AuroraBackground />
      <ScrollProgress />
      <CursorGlow />
      <LanguageBar />
      <SmoothScroll>{children}</SmoothScroll>
    </div>
  );
}
