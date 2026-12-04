export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://mahjdojo.com";

export const publicRoutes = [
  { path: "/", title: "Home", group: "MahjDojo", lastModified: "2026-12-04", priority: 1 },
  { path: "/learn", title: "Learn American Mahjong", group: "Learn", lastModified: "2026-12-04", priority: .9 },
  { path: "/learn/how-to-play-american-mahjong", title: "How to play American Mahjong", group: "Learn", lastModified: "2026-12-04", priority: .8 },
  { path: "/learn/american-mahjong-tiles", title: "American Mahjong tiles", group: "Learn", lastModified: "2026-12-04", priority: .8 },
  { path: "/learn/american-mahjong-terms", title: "American Mahjong terms", group: "Learn", lastModified: "2026-12-04", priority: .8 },
  { path: "/learn/charleston", title: "The Charleston", group: "Learn", lastModified: "2026-12-04", priority: .8 },
  { path: "/learn/first-mahjong-game", title: "Your first Mahjong game", group: "Learn", lastModified: "2026-12-04", priority: .8 },
  { path: "/train", title: "Train your Mahjong skills", group: "Practice", lastModified: "2026-12-04", priority: .8 },
  { path: "/train/knowledge-quiz", title: "Beginner knowledge quiz", group: "Practice", lastModified: "2026-12-04", priority: .7 },
  { path: "/guides", title: "American Mahjong guides", group: "Explore", lastModified: "2026-12-04", priority: .7 },
  { path: "/about", title: "About MahjDojo", group: "Explore", lastModified: "2026-12-04", priority: .6 },
  { path: "/sitemap", title: "HTML sitemap", group: "Explore", lastModified: "2026-12-04", priority: .4 }
] as const;

export function absoluteUrl(path: string) { return new URL(path, SITE_URL).toString(); }
