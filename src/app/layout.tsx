import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({ subsets: ["latin"], variable: "--font-editorial", display: "swap", weight: ["500", "600", "700"] });
const sans = Manrope({ subsets: ["latin"], variable: "--font-interface", display: "swap" });
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://mahjdojo.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "MahjDojo | Learn American Mahjong with Confidence", template: "%s | MahjDojo" },
  description: "Learn American Mahjong through clear lessons and interactive practice. Build the confidence to join any table with MahjDojo.",
  authors: [{ name: "MahjDojo editorial team" }],
  creator: "MahjDojo",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website", url: "/", siteName: "MahjDojo", title: "MahjDojo — Learn. Play. Master.",
    description: "A calmer, clearer way to learn American Mahjong.", images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "MahjDojo — Learn. Play. Master." }]
  },
  twitter: { card: "summary_large_image", title: "MahjDojo — Learn. Play. Master.", description: "A calmer, clearer way to learn American Mahjong.", images: ["/opengraph-image"] },
  verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
};

export const viewport: Viewport = { themeColor: "#315744", colorScheme: "light" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-US" className={`${serif.variable} ${sans.variable}`}><body>{children}</body></html>;
}
