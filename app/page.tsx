import type { Metadata } from "next";
import { Portfolio } from "@/components/portfolio";
import { Writing } from "@/components/writing";
import { absoluteUrl, seo } from "@/lib/seo";
import { homeStructuredData } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: { absolute: seo.title },
  description: seo.description,
  alternates: { canonical: seo.url },
  openGraph: {
    title: seo.title,
    description: seo.description,
    type: "profile",
    siteName: seo.siteName,
    locale: seo.locale,
    url: seo.url,
    images: [{ url: absoluteUrl("/og-image.png"), width: 1280, height: 720, alt: "Dhruv Sahoo — Design Engineer portfolio preview" }],
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
    creator: `@${new URL(seo.socialProfiles.x).pathname.slice(1)}`,
    images: [{ url: absoluteUrl("/twitter-card.png"), alt: "Dhruv Sahoo — Design Engineer portfolio preview" }],
  },
};

export default function Page() {
  const data = homeStructuredData();
  return <>
    {data && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />}
    <Portfolio beforeFooter={<Writing />} />
  </>;
}
