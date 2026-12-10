import { socialProfiles } from "@/data/Social";

// The apex and Vercel domains also serve this site, but www is the production host.
export const canonicalOrigin = "https://www.dhruvx.studio";

export const seo = {
  siteName: "Dhruv Sahoo",
  fullName: "Dhruv Sahoo",
  alternateName: "Dhruv",
  professionalTitle: "Design Engineer",
  title: "Dhruv Sahoo — Design Engineer",
  titleTemplate: "%s | Dhruv Sahoo",
  description: "Dhruv Sahoo is a design engineer from Delhi exploring visuals, web, software and games. Explore his projects, experiments and writing.",
  locale: "en_IN",
  url: canonicalOrigin,
  socialProfiles,
} as const;

export function absoluteUrl(path = "/"): string {
  return new URL(path, seo.url).toString();
}
