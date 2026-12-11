import type { Metadata, Viewport } from "next";
import { fontVariables } from "./fonts";
import "@/styles/main.scss";

export const metadata: Metadata = {
  title: "Кондратьева Елизавета — Продуктовый дизайнер",
  description:
    "Портфолио продуктового дизайнера: B2B, EdTech и e-commerce. Проекты SellSaver, HairGrad, Newdex, «Смарт» и «Мапинс».",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
