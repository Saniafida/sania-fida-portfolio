import type { Metadata, Viewport } from "next";
import "@fontsource-variable/newsreader";
import "@fontsource-variable/instrument-sans";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sania Fida | Full-Stack, Mobile and Game Developer",
  description: "Portfolio of Sania Fida: full-stack, Flutter, mobile app and game development.",
};
export const viewport: Viewport = { themeColor: "#051710" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
