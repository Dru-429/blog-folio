import { projects } from "@/data/Project";
import { absoluteUrl, seo } from "@/lib/seo";

export function homeStructuredData() {
  const home = absoluteUrl();
  if (!home) return undefined;

  const personId = `${home}#person`;
  const websiteId = `${home}#website`;
  const pageId = `${home}#webpage`;
  const projectItems = projects.map((project, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": project.github ? "SoftwareSourceCode" : "CreativeWork",
      "@id": `${home}#project-${index + 1}`,
      name: project.name,
      description: project.desc.trim(),
      creator: { "@id": personId },
      ...(project.link && project.link !== project.github && !projects.some(other => other !== project && other.link === project.link) ? { url: project.link } : {}),
      ...(project.github && !projects.some(other => other !== project && other.github === project.github) ? { codeRepository: project.github } : {}),
    },
  }));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: seo.fullName,
        alternateName: seo.alternateName,
        url: home,
        description: seo.description,
        jobTitle: seo.professionalTitle,
        sameAs: Object.values(seo.socialProfiles),
        knowsAbout: ["Visual design", "Web development", "Software", "Games"],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: home,
        name: seo.siteName,
        publisher: { "@id": personId },
        inLanguage: "en",
      },
      {
        "@type": "ProfilePage",
        "@id": pageId,
        url: home,
        name: seo.title,
        description: seo.description,
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
        inLanguage: "en",
      },
      {
        "@type": "ItemList",
        "@id": `${home}#projects`,
        name: "Projects by Dhruv Sahoo",
        itemListElement: projectItems,
      },
    ],
  };
}
