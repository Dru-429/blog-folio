import type { Metadata } from "next";
import { Portfolio } from "@/components/portfolio";
import { Writing } from "@/components/writing";
import { seo } from "@/lib/seo";
import { homeStructuredData } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: { absolute: seo.title },
  description: seo.description,
  ...(seo.url ? { alternates: { canonical: seo.url } } : {}),
  openGraph: {
    title: seo.title,
    description: seo.description,
    type: "profile",
    siteName: seo.siteName,
    locale: seo.locale,
    ...(seo.url ? { url: seo.url } : {}),
  },
  twitter: {
    card: "summary",
    title: seo.title,
    description: seo.description,
    creator: `@${new URL(seo.socialProfiles.x).pathname.slice(1)}`,
  },
};

export default function Page() {
  const data = homeStructuredData();
  return <>
    {data && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />}
    <Portfolio beforeFooter={<Writing />} />
  </>;
}
