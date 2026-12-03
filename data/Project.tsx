export type Project = {
  name: string;
  desc: string;
  logo: string;
  banner: string;
  link?: string;
  github?: string;
  stars?: number;
};

const logoPlaceholder = "/assets/projects/placeholder-logo.svg";
const bannerPlaceholder = "/assets/projects/placeholder-banner.svg";

/** Portfolio and “More from me” listings share this array. */
export const projects: Project[] = [
  {
    name: "GitHub Wrapped",
    desc: "Generates a Spotify-style year-in-code show from your GitHub activity.",
    logo: logoPlaceholder,
    banner: bannerPlaceholder,
    link: "#",
    github: "https://github.com",
    stars: 128,
  },
  {
    name: "README",
    desc: "Generates polished README files for your repositories.",
    logo: logoPlaceholder,
    banner: bannerPlaceholder,
    link: "#",
    github: "https://github.com",
  },
];