import { socialProfiles } from "@/data/Social";

function productionUrl(): string | undefined {
  const raw = process.env.NEXT_PUBLIC_SITE_URL;
  if (!raw) return undefined;
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:" || url.hostname === "localhost" || url.hostname.endsWith(".localhost") || url.search || url.hash || url.pathname !== "/") return undefined;
    return url.origin;
  } catch {
    return undefined;
  }
}

export const seo = {
  siteName: "Dhruv Sahoo",
  fullName: "Dhruv Sahoo",
  alternateName: "Dhruv",
  professionalTitle: "Design Engineer",
  title: "Dhruv Sahoo — Design Engineer",
  titleTemplate: "%s | Dhruv Sahoo",
  description: "Dhruv Sahoo is a design engineer from Delhi exploring visuals, web, software and games. Explore his projects, experiments and writing.",
  locale: "en_IN",
  url: productionUrl(),
  socialProfiles,
} as const;

export function absoluteUrl(path = "/"): string | undefined {
  return seo.url ? new URL(path, seo.url).toString() : undefined;
}
