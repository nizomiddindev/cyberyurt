import type { Metadata } from "next";
import { Suspense } from "react";
import { JetBrains_Mono, Onest, Unbounded } from "next/font/google";
import { SiteHeader, SiteHeaderFallback } from "@/components/auth/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { siteConfig } from "@/config/site";
import { getMessages } from "@/locales";
import "./globals.css";

// Fonts (design v2): Onest for text (clean, good with Uzbek Latin o‘/g‘),
// Unbounded for display headings, JetBrains Mono for the terminal and code.
const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin", "latin-ext"],
});

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin", "latin-ext"],
  weight: ["500", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin", "latin-ext"],
});

const messages = getMessages();

export const metadata: Metadata = {
  title: siteConfig.siteName,
  description: messages.meta.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="uz"
      className={`${onest.variable} ${unbounded.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans flex flex-col">
        <Suspense fallback={<SiteHeaderFallback />}>
          <SiteHeader />
        </Suspense>
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
