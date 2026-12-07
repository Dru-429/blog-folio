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
      { text: "10k+ visits", position: Top },
      { text: "Year in code recap", position: Left },
      { text: "13 GitHub stars", position: Right },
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
      { text: "Play in the terminal", position: Top },
      { text: "Built in 2 weeks", position: Bottom },
      { text: "Retro arcade feel", position: Right },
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
      { text: "ELO-ranked portfolios", position: Left },
      { text: "Upload & explore", position: Top },
      { text: "Design discovery", position: Bottom },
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
      { text: "One-fetch README", position: Top },
      { text: "CLI aesthetics", position: Left },
      { text: "11 GitHub stars", position: Right },
    ],
  },
];