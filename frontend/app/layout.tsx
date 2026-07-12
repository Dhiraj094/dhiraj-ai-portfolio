import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { CursorAura } from "@/components/animations/cursor-aura";
import { GridBackground } from "@/components/animations/grid-background";
import { FloatingChat } from "@/components/ai-assistant/floating-chat";
import { ScrollProgress } from "@/components/animations/scroll-progress";

export const metadata: Metadata = {
  metadataBase: new URL("https://neuraldeck.ai"),
  title: {
    default: "NeuralDeck — Dhiraj Dabhade · AI/ML Engineer",
    template: "%s · NeuralDeck",
  },
  description:
    "NeuralDeck is Dhiraj Dabhade's AI-native portfolio: production RAG systems, multi-agent platforms, computer-vision pipelines, and a digital twin you can talk to.",
  keywords: [
    "NeuralDeck",
    "AI Engineer",
    "ML Engineer",
    "RAG",
    "LLM",
    "Computer Vision",
    "Multi-Agent",
    "Dhiraj Dabhade",
  ],
  authors: [{ name: "Dhiraj Dabhade" }],
  openGraph: {
    title: "NeuralDeck — Dhiraj Dabhade",
    description:
      "An AI-native portfolio. Talk to a RAG-grounded digital twin, explore production AI systems, and watch each project narrate itself.",
    type: "website",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#050816",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="relative">
        {/* Decorative layers — kept behind everything */}
        <GridBackground />
        <CursorAura />

        <ScrollProgress />
        <SiteHeader />
        <main className="relative">{children}</main>
        <SiteFooter />
        <FloatingChat />
      </body>
    </html>
  );
}
