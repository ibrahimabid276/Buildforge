import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SiteBackground from "@/components/effects/SiteBackground";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "BuildForge — Build Smarter. Game Better.",
    template: "%s | BuildForge",
  },
  description:
    "Build a compatible PC within your budget, analyze your current system, estimate gaming performance, and find the upgrades that matter.",
  openGraph: {
    type: "website",
    siteName: "BuildForge",
    title: "BuildForge — Build Smarter. Game Better.",
    description:
      "Build a compatible PC within your budget, analyze your current system, estimate gaming performance, and find the upgrades that matter.",
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: "BuildForge — Build Smarter. Game Better.",
    description: "Build a compatible PC, check your system, estimate FPS, and compare hardware.",
  },
  alternates: { canonical: "/" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <script
          dangerouslySetInnerHTML={{
            __html: "try{var t=localStorage.getItem('buildforge:theme')||'dark';document.documentElement.setAttribute('data-theme',t);}catch(e){}",
          }}
        />
        <SiteBackground />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
