import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next"
import { SiteLoadReveal } from "@/components/site-load-reveal";
import { seo } from "@/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  ...(seo.url ? { metadataBase: new URL(seo.url) } : {}),
  title: { default: seo.title, template: seo.titleTemplate },
  description: seo.description,
  applicationName: seo.siteName,
  authors: [{ name: seo.fullName, ...(seo.url ? { url: seo.url } : {}) }],
  creator: seo.fullName,
  publisher: seo.fullName,
  robots: { index: Boolean(seo.url), follow: Boolean(seo.url), googleBot: { index: Boolean(seo.url), follow: Boolean(seo.url) } },
  ...(process.env.GOOGLE_SITE_VERIFICATION || process.env.BING_SITE_VERIFICATION
    ? { verification: {
        ...(process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : {}),
        ...(process.env.BING_SITE_VERIFICATION ? { other: { "msvalidate.01": process.env.BING_SITE_VERIFICATION } } : {}),
      } }
    : {}),
  icons: {
    icon: [
      { url: "/fav/favicon.ico" },
      { url: "/fav/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/fav/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/fav/apple-touch-icon.png",
  },
  manifest: "/fav/site.webmanifest",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SiteLoadReveal>
          {children}
        </SiteLoadReveal>
        <Analytics/>
      </body>
    </html>
  );
}
