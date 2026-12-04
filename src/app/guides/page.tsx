import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { SiteShell } from "@/components/site-shell";
import { lessons } from "@/content/lessons";

export const metadata: Metadata = { title: "American Mahjong beginner guides", description: "Browse reviewed beginner guides to American Mahjong tiles, table terms, game flow, the Charleston and first-game preparation.", alternates: { canonical: "/guides" } };
export default function GuidesPage() { return <SiteShell><header className="page-hero"><div className="container lesson-measure"><Breadcrumbs items={[{label:"Home",href:"/"},{label:"Guides"}]} /><p className="eyebrow">Educational guide index</p><h1>Beginner guides for the questions that come up at the table.</h1><p className="page-intro">These published resources are part of the same reviewed learning sequence. No empty archives, tags or placeholder articles.</p></div></header><section className="section"><div className="container guide-index">{lessons.map((lesson) => <Link className="guide-index-card" href={lesson.path} key={lesson.id}><p className="eyebrow">Beginner guide</p><h2>{lesson.title}</h2><p>{lesson.description}</p><strong>Read guide</strong></Link>)}</div></section></SiteShell>; }
