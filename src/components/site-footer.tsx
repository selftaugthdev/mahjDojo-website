import Link from "next/link";

export function SiteFooter() {
  return <footer className="site-footer"><div className="container footer-grid">
    <div><Link className="brand brand--footer" href="/"><span className="brand-mark" aria-hidden="true">東</span><span>MahjDojo</span></Link><p>Learn. Play. Master.</p></div>
    <div><h2>Explore</h2><Link href="/learn">Learn</Link><Link href="/train">Train</Link><Link href="/guides">Guides</Link><Link href="/about">About</Link></div>
    <div><h2>Directory</h2><Link href="/sitemap">HTML sitemap</Link><Link href="/sitemap.xml">XML sitemap</Link><Link href="/#waitlist">App waitlist</Link></div>
    <div><h2>Independence</h2><p>MahjDojo is independent and is not affiliated with or endorsed by the National Mah Jongg League.</p></div>
  </div><div className="container footer-bottom"><span>© {new Date().getFullYear()} MahjDojo</span><span>English (US) · American Mahjong</span></div></footer>;
}
