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

export const projects: Project[] = [
  {
    name: "GitHub Wrapped",
    desc: "Get Spotify like year-in-code of your GitHub activities. Explore and share.",
    logo: logoPlaceholder,
    banner: "/assets/projects/githubwrapped.png",
    link: "https://githubrapped.vercel.app/",
    github: "https://github.com/Dru-429/github-wrapped",
    stars: 13,
  },
  {
    name: "Terminal Invaders",
    desc: "Play Space Invaders at your terminal while ur agents running in the bg.",
    logo: logoPlaceholder,
    banner: "/assets/projects/terminalinvaderes.png",
    link: "https://terminalinvader.vercel.app/",
    github: "https://github.com/Dru-429/Terminal-invaders",
    stars: 5,

  },
  {
    name: "Xfolios",
    desc: "Explor best desinged websites ranked by ELO rating. Uploads urs and play to explore others.",
    logo: logoPlaceholder,
    banner: "/assets/projects/xfolios.png",
    link: "https://terminalinvader.vercel.app/",
    github: "https://github.com/Dru-429/Terminal-invaders",
    stars: 0,
  },
  {
    name: "Terminal Readme",
    desc: "Terminla style readme building tool, with a single fetch, build and copy.",
    logo: logoPlaceholder,
    banner: "/assets/projects/terminlareadme.png",
    link: "https://githubrapped.vercel.app/",
    github: "https://github.com/Dru-429/github-wrapped",
    stars: 11,
  },
];