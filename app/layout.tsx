import type { Metadata } from "next";
import { Hanken_Grotesk, Newsreader } from "next/font/google";
import { me } from "@/content";
import "./globals.css";

const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken" });
const newsreader = Newsreader({ subsets: ["latin"], variable: "--font-newsreader", axes: ["opsz"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://benmaltimouaad.com"),
  alternates: { canonical: "./" }, // the www address shows the same pages; this names the main one
  title: { default: `${me.fullName}, ${me.role.toLowerCase()}`, template: `%s | ${me.fullName}` },
  description: me.intro,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${hanken.variable} ${newsreader.variable}`}>
      <body>
        <a className="absolute left-[-999px] z-10 bg-ink px-4 py-3 text-paper focus:left-0" href="#main">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
