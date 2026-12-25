import type { Metadata, Viewport } from "next";
import { Fraunces, DM_Sans, Noto_Sans_Telugu } from "next/font/google";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Chatbot } from "@/components/chatbot/Chatbot";
import { CustomCursor, PageTransition } from "@/components/ui/motion";
import { BrandIntro } from "@/components/intro/BrandIntro";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { Clarity } from "@/components/analytics/Clarity";
import "@/app/scroll.css";
import { site } from "@/data/site";
import { brandColors } from "@/data/brand";
import "@/app/globals.css";
import { translator, type LocaleProps } from "@/data/language";

const telugu = Noto_Sans_Telugu({ subsets: ["telugu"], display: "swap", variable: "--telugu", preload: false });

// One variable file per family covers the weights used across the site.
const heading = Fraunces({ weight: "variable", subsets: ["latin"], variable: "--fraunces" });
const body = DM_Sans({ weight: "variable", subsets: ["latin"], variable: "--dm-sans" });

export const viewport: Viewport = { viewportFit: "cover" };

export const metadata: Metadata = {
  metadataBase: new URL(site.siteUrl),
  title: { default: site.name, template: `%s | ${site.name}` },
};

export default function SiteLayout({ children, lang }: LocaleProps & { children: React.ReactNode }) {
  return (
    <html data-scroll-behavior="smooth" lang={lang === "te" ? "te" : "en-IN"} className={`${telugu.variable} ${heading.variable} ${body.variable}`}
      style={{
        "--brand": brandColors.brand,
        "--cream": brandColors.cream,
        "--gold": brandColors.gold,
        "--light-gold": brandColors.lightGold,
      } as React.CSSProperties}>
      <body className="flex min-h-dvh flex-col">
        <a href="#main-content" className="skip-link">{translator(lang)("Skip to content")}</a>
        <BrandIntro />
        <SmoothScroll>
          <Navbar />
          <PageTransition>{children}</PageTransition>
          <Footer lang={lang} />
          <MobileActionBar />
          <FloatingWhatsApp />
          <Chatbot />
          <CustomCursor />
        </SmoothScroll>
        <GoogleAnalytics />
        <Clarity />
      </body>
    </html>
  );
}
