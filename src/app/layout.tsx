import type { Metadata } from "next";
import { Suspense } from "react";
import { JetBrains_Mono, Source_Sans_3, Ubuntu } from "next/font/google";
import { SiteHeader, SiteHeaderFallback } from "@/components/auth/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteProfileBanner } from "@/components/SiteProfileBanner";
import { siteConfig } from "@/config/site";
import { getMetadataBase } from "@/lib/metadata";
import { getMessages } from "@/locales";
import "./globals.css";

// Fonts (design v3): Ubuntu for headings, Source Sans 3 for body text,
// JetBrains Mono for terminal and code.
const sourceSans3 = Source_Sans_3({
  variable: "--font-source-sans-3",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600"],
});

const ubuntu = Ubuntu({
  variable: "--font-ubuntu",
  subsets: ["latin", "latin-ext"],
  weight: ["500", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin", "latin-ext"],
});

const messages = getMessages();

const defaultTitle = `${siteConfig.siteName} — ${messages.meta.homeTitle}`;

export const metadata: Metadata = {
  metadataBase: getMetadataBase(),
  title: {
    default: defaultTitle,
    template: `%s · ${siteConfig.siteName}`,
  },
  description: messages.meta.description,
  openGraph: {
    title: defaultTitle,
    description: messages.meta.description,
    siteName: siteConfig.siteName,
    locale: "uz_UZ",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: messages.meta.description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="uz"
      className={`${sourceSans3.variable} ${ubuntu.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans flex flex-col">
        <Suspense fallback={<SiteHeaderFallback />}>
          <SiteHeader />
        </Suspense>
        <Suspense fallback={null}>
          <SiteProfileBanner />
        </Suspense>
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
