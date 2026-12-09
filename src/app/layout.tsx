import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { TopBar } from "@/components/layout/TopBar";
import { site } from "@/content/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

const displayBrand = site.brand.startsWith("[")
  ? "Part Time Accountant"
  : site.brand;

const themeScript = `
  try {
    if (localStorage.getItem("site-theme") === "branddark") {
      document.documentElement.dataset.theme = "branddark";
    }
  } catch {
    // Keep the default theme when browser storage is unavailable.
  }
`;

export const metadata: Metadata = {
  title: {
    default: displayBrand,
    template: `%s | ${displayBrand}`,
  },
  description: site.offer,
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="brandlight"
      className={`${inter.variable} ${jakarta.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh bg-base-100 font-sans text-base-content antialiased">
        <a
          id="site-top"
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-field focus:bg-base-100 focus:px-4 focus:py-2"
        >
          Skip to content
        </a>

        <header className="sticky top-0 z-30">
          <TopBar />
          <Navbar />
        </header>

        {children}

        <Footer />
        <FloatingActions />
        <CookieBanner />
      </body>
    </html>
  );
}