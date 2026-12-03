import type { Metadata } from "next";
import type { ReactNode } from "react";
import "lenis/dist/lenis.css";
import "./globals.css";
import { body, display, mono } from "./fonts";
import { PauseProvider, PauseToggle, SmoothScroll } from "@/lib/motion";

// ADR 0008: concepts are never indexed. Keep robots as it is; the house check fails without it.
export const metadata: Metadata = {
  title: "Concept by MasterBorn",
  description: "A landing page concept prepared by MasterBorn. Product data is illustrative.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <PauseProvider>
          <SmoothScroll>{children}</SmoothScroll>
          <PauseToggle />
        </PauseProvider>
      </body>
    </html>
  );
}
