import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { SiteShell } from "@/components/site-shell";
import { publicRoutes } from "@/content/routes";

export const metadata: Metadata = { title: "Sitemap", description: "A readable directory of MahjDojo lessons, training tools and public information pages.", alternates: { canonical: "/sitemap" } };
export default function SitemapPage() { const groups = [...new Set(publicRoutes.map((route) => route.group))]; return <SiteShell><header className="page-hero compact"><div className="container lesson-measure"><Breadcrumbs items={[{label:"Home",href:"/"},{label:"Sitemap"}]} /><p className="eyebrow">Site directory</p><h1>Find your next step.</h1><p className="page-intro">Every link below leads to a published public page.</p></div></header><section className="section"><div className="container sitemap-groups">{groups.map((group) => <section key={group}><h2>{group}</h2><ul>{publicRoutes.filter((route) => route.group === group).map((route) => <li key={route.path}><Link href={route.path}>{route.title}</Link></li>)}</ul></section>)}</div></section></SiteShell>; }
