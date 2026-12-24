import type { Metadata } from "next";
import { Hanken_Grotesk } from "next/font/google";
import { me } from "@/content";
import "./globals.css";

const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken" });

export const metadata: Metadata = {
  title: { default: `${me.fullName}, ${me.role.toLowerCase()}`, template: `%s | ${me.fullName}` },
  description: me.intro,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={hanken.variable}>
      <body>
        <a className="absolute left-[-999px] z-10 bg-ink px-4 py-3 text-paper focus:left-0" href="#main">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
