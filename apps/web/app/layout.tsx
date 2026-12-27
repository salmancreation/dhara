import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "@fontsource/hind-siliguri/400.css";
import "@fontsource/hind-siliguri/600.css";
import "@fontsource/hind-siliguri/700.css";
import "@fontsource/noto-serif-bengali/400.css";
import "@fontsource/noto-serif-bengali/700.css";
import "./globals.css";
import { Logo } from "@/components/Logo";
import { Nav } from "@/components/Nav";
import { Emergency } from "@/components/Emergency";
import { Footer } from "@/components/Footer";
import { Pwa } from "@/components/Pwa";
import { BASE } from "@/lib/base";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const DESC = "সমস্যা লিখে বাংলাদেশের আইনের ধারা খুঁজুন। মূল লেখা, সরকারি লিংক ও জরুরি নম্বর।";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "ধারা: সহজ বাংলায় বাংলাদেশের আইন", template: "%s | ধারা" },
  description: DESC,
  // আইনজীবী যাচাই না হওয়া পর্যন্ত সার্চ ইঞ্জিনে দেখানো হবে না
  robots: { index: false, follow: false },
  icons: { icon: [{ url: `${BASE}/favicon.svg`, type: "image/svg+xml" }, { url: `${BASE}/favicon.ico` }], apple: `${BASE}/apple-touch-icon.png` },
  manifest: `${BASE}/manifest.webmanifest`,
  openGraph: { title: "ধারা: নিজের ভাষায় নিজের অধিকার", description: DESC, locale: "bn_BD", type: "website", images: [`${SITE}/banner.png`] },
};
export const viewport: Viewport = { themeColor: "#0b4f6c" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-30 focus:bg-bg focus:p-3">মূল অংশে যান</a>
        <header className="sticky top-0 z-20 border-b border-line bg-bg">
          <div className="wrap flex h-16 items-center justify-between gap-3">
            <Link href="/" aria-label="ধারা হোম"><Logo /></Link>
            <Nav place="top" />
            <Emergency />
          </div>
        </header>
        <Pwa />
        <main id="main" className="min-h-[60vh]">{children}</main>
        <Footer />
        <Nav place="bottom" />
      </body>
    </html>
  );
}
