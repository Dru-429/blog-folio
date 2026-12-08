type Kind = "post" | "blog";

export type Piece = {
  kind: Kind;
  date: string;
  longDate: string;
  meta: string;
  likes: string;
  title: string;
  excerpt: string;
  href: string;
};

export const PIECES: Piece[] = [
  {
    kind: "post",
    date: "2026.08.18",
    longDate: "Aug 18, 2026",
    meta: "11.4k views",
    likes: "199",
    title: "8 months in 2026 year in review",
    excerpt: "All the projects I built + honest take on ad-hoc teaching, backend confidence, and what actually stuck.",
    href: "https://x.com/10xdhruv/status/2089804179267342750",
  },
  {
    kind: "post",
    date: "2026.09.11",
    longDate: "Sep 11, 2026",
    meta: "4.8k views",
    likes: "97",
    title: "Winter Arc: Starting CF sheets + AWS",
    excerpt: "Solved Codeforces sheet, one Neetcode, played with S3 & distributions.",
    href: "https://x.com/10xdhruv/status/2098303713576464397",
  },
  {
    kind: "post",
    date: "2026.09.09",
    longDate: "Sep 9, 2026",
    meta: "8.8k views",
    likes: "91",
    title: "Terminal README Intro",
    excerpt: "Clear video walkthrough of the setup. No more X Premium, so make this one go viral.",
    href: "https://x.com/10xdhruv/status/2097590549050175665",
  },
  {
    kind: "post",
    date: "2026.08.26",
    longDate: "Aug 26, 2026",
    meta: "10.8k views",
    likes: "76",
    title: "Friendly reminder - What to build actually",
    excerpt: "Trello, LinkedIn, YT, Paytm, Leetcode, Hissfield AI… plus the real review of the ad-hoc style that finally clicked.",
    href: "https://x.com/10xdhruv/status/2092534063647310111",
  },
  {
    kind: "post",
    date: "2026.09.27",
    longDate: "Sep 27, 2026",
    meta: "3.3k views",
    likes: "76",
    title: "Winter Arc: Day 26 — Docker components + UI redesign",
    excerpt: "Night session rebuilding Kirat’s old projects, Hero + Nav redesign. 6.5 hrs code, 4 hrs sleep. Plans locked in.",
    href: "https://x.com/10xdhruv/status/2104209392728236116",
  },
  {
    kind: "post",
    date: "2026.09.21",
    longDate: "Sep 21, 2026",
    meta: "4.2k views",
    likes: "59",
    title: "Day 1 — recording in public",
    excerpt: "Looking at Awwwards 21st.dev. But Best real resources are still right here on X.",
    href: "https://x.com/10xdhruv/status/2102063117928919272",
  },
  {
    kind: "post",
    date: "2026.09.21",
    longDate: "Sep 21, 2026",
    meta: "6.4k views",
    likes: "49",
    title: "Why do all portfolios look the same?",
    excerpt: "The same gradient, the same animations, the same layout.",
    href: "https://x.com/10xdhruv/status/2101869312764199418",
  },

  {
    kind: "post",
    date: "2026.07.16",
    longDate: "Jul 16, 2026",
    meta: "1.9k views",
    likes: "36",
    title: "2026 mid-year update — expectations vs reality",
    excerpt: "Joined 100x, built projects, 102 DSA questions, still no internship or Mac. Honest check-in.",
    href: "https://x.com/10xdhruv/status/2077843418181689526",
  },
]
