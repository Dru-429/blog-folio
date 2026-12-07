export const Left = "left" as const;
export const Right = "right" as const;
export const Top = "top" as const;
export const Bottom = "bottom" as const;

export type HighlightPosition = typeof Left | typeof Right | typeof Top | typeof Bottom;

export type ProjectHighlight = {
  text: string;
  position: HighlightPosition;
};

export type Project = {
  name: string;
  desc: string;
  logo: string;
  banner: string;
  highlights: ProjectHighlight[];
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
    highlights: [
      { text: "1.4k+ users", position: Left },
    ],
  },
  {
    name: "Terminal Invaders",
    desc: "Play Space Invaders at your terminal while ur agents running in the bg.",
    logo: logoPlaceholder,
    banner: "/assets/projects/terminalinvaderes.png",
    link: "https://terminalinvader.vercel.app/",
    github: "https://github.com/Dru-429/Terminal-invaders",
    stars: 5,
    highlights: [
      { text: "1k + downloads", position: Top },
      { text: "Built on NPM", position: Right },
    ],
  },
  {
    name: "Xfolios",
    desc: "Explor best desinged websites ranked by ELO rating. Uploads urs and play to explore others.",
    logo: logoPlaceholder,
    banner: "/assets/projects/xfolios.png",
    link: "https://terminalinvader.vercel.app/",
    github: "https://github.com/Dru-429/Terminal-invaders",
    stars: 0,
    highlights: [
      { text: "under Construction", position: Left },
      { text: "Be the beta tester", position: Top },
    ],
  },
  {
    name: "Terminal Readme",
    desc: "Terminla style readme building tool, with a single fetch, build and copy.",
    logo: logoPlaceholder,
    banner: "/assets/projects/terminlareadme.png",
    link: "https://githubrapped.vercel.app/",
    github: "https://github.com/Dru-429/github-wrapped",
    stars: 11,
    highlights: [
      { text: "1.2K+ visitors", position: Right },
    ],
  },
];