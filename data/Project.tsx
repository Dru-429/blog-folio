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
  live: boolean;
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
    live: true,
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
    live: true,
    desc: "Play Space Invaders at your terminal while ur agents running in the bg.",
    logo: logoPlaceholder,
    banner: "/assets/projects/terminalinvaderes.png",
    link: "https://terminalinvader.vercel.app/",
    github: "https://github.com/Dru-429/Terminal-invaders",
    stars: 5,
    highlights: [
      { text: "1k + downloads", position: Top },
      { text: "Live on NPM", position: Right },
    ],
  },
  {
    name: "Xfolios",
    live: false,
    desc: "Explor best desinged websites ranked by ELO rating. Uploads urs and play to explore others.",
    logo: logoPlaceholder,
    banner: "/assets/projects/xfolios.png",
    link: "https://xfolios.vercel.app/",
    github: "https://github.com/Dru-429/xfolios",
    stars: 0,
    highlights: [
      { text: "under Construction", position: Left },
      { text: "Be the beta tester", position: Top },
    ],
  },
  {
    name: "Terminal Readme",
    live: true,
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

  {
    name: "Roadster Rush",
    live: true,
    desc: "Drive n fly Tesla Roadster at the busiest Bangalore roads. With the real traffics and noise all around.",
    logo: "/assets/projects/roadster_rush_logo.png",
    banner: "/assets/projects/githubwrapped.png",
    link: "https://roadsterrushblr.vercel.app/",
    github: "https://github.com/Dru-429/roadster-rush",
    stars: 13,
    highlights: [
    ],
  },
  {
    name: "Portfolio",
    live: true,
    desc: "My year old portfolio website :), with over engineered elements and animations. ",
    logo: "/assets/projects/dru-logo.png",
    banner: "/assets/projects/terminalinvaderes.png",
    link: "https://dhruvsahoo.vercel.app/",
    github: "https://github.com/Dru-429/Portfolio",
    stars: 5,
    highlights: [
    ],
  },
  {
    name: "Wall em",
    live: false,
    desc: "Building a auto update wallpaper app, where u could dump photos, progress bar, todos and more. ",
    logo: logoPlaceholder,
    banner: "/assets/projects/terminalinvaderes.png",
    link: "https://github.com/Dru-429/wall-em",
    github: "https://github.com/Dru-429/wall-em",
    stars: 5,
    highlights: [
    ],
  },

];
