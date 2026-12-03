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

/** Portfolio and “More from me” listings share this array. */
export const projects: Project[] = [
  {
    name: "GitHub Wrapped",
    desc: "Generates a Spotify-style year-in-code show from your GitHub activity.",
    logo: logoPlaceholder,
    banner: "/assets/projects/githubwrapped.png",
    link: "#",
    github: "https://github.com",
    stars: 128,
  },
  {
    name: "README",
    desc: "Generates polished README files for your repositories.",
    logo: logoPlaceholder,
    banner: "/assets/projects/terminlareadme.png",
    link: "#",
    github: "https://github.com",
  },
  {
    name: "Terminal Invaders",
    desc: "A space-invaders game you play in the terminal.",
    logo: logoPlaceholder,
    banner: "/assets/projects/terminalinvaderes.png",
  },
  {
    name: "Xfolios",
    desc: "Chess.com for the best websites.",
    logo: logoPlaceholder,
    banner: "/assets/projects/xfolios.png",
  },
];