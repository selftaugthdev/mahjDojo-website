import Link from "next/link";
import { MahjongTile } from "./mahjong-tile";
import { Breadcrumbs } from "./breadcrumbs";
import { SiteShell } from "./site-shell";
import { absoluteUrl } from "@/content/routes";
import { lessons, lessonsReviewedAt, type Lesson } from "@/content/lessons";

const sources = [
  { label: "American Mah Jongg Association: rules overview", href: "https://www.americanmahjonggassociation.com/american-mah-jongg-rules" },
  { label: "American Mah Jongg Association: Charleston reference", href: "https://guide.americanmahjonggassociation.com/how-to-play-american-mah-jongg/the-charleston/" }
];

export function LessonPage({ lesson }: { lesson: Lesson }) {
  const index = lessons.findIndex((item) => item.id === lesson.id);
  const schema = [
    { "@context": "https://schema.org", "@type": "LearningResource", name: lesson.title, description: lesson.description, url: absoluteUrl(lesson.path), dateModified: lessonsReviewedAt, educationalLevel: "Beginner", learningResourceType: "Lesson", inLanguage: "en-US", provider: { "@type": "Organization", name: "MahjDojo", url: absoluteUrl("/") } },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") }, { "@type": "ListItem", position: 2, name: "Learn", item: absoluteUrl("/learn") }, { "@type": "ListItem", position: 3, name: lesson.title, item: absoluteUrl(lesson.path) }] },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: lesson.faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) }
  ];
  return <SiteShell>
    <article className="lesson-page"><header className="lesson-hero"><div className="container lesson-measure"><Breadcrumbs items={[{label:"Home",href:"/"},{label:"Learn",href:"/learn"},{label:lesson.title}]} /><p className="eyebrow">Beginner lesson {index + 1} of {lessons.length}</p><h1>{lesson.title}</h1><p className="answer-box">{lesson.directAnswer}</p><p className="review-date">Last reviewed: <time dateTime={lessonsReviewedAt}>December 4, 2026</time></p></div></header>
    <div className="container lesson-layout"><aside className="learn-summary"><h2>What you’ll learn</h2><ul>{lesson.learn.map((item) => <li key={item}>{item}</li>)}</ul>{lesson.id === "american-mahjong-tiles" && <div className="lesson-tiles" aria-label="Original illustrations of a Dot, Bam and East Wind tile"><MahjongTile tileId="am-dot-5" size="small" /><MahjongTile tileId="am-bam-3" size="small" /><MahjongTile tileId="am-wind-east" size="small" /></div>}</aside>
      <div className="lesson-content"><section><h2>Key takeaways</h2><ul className="takeaways">{lesson.takeaways.map((item) => <li key={item}>{item}</li>)}</ul></section>
        {lesson.sections.map((section) => <section key={section.heading}><h2>{section.heading}</h2><p>{section.body}</p></section>)}
        <section><h2>Glossary</h2><dl className="glossary">{lesson.glossary.map((item) => <div id={`term-${item.term.toLowerCase().replaceAll(" ", "-")}`} key={item.term}><dt>{item.term}</dt><dd>{item.definition}</dd></div>)}</dl></section>
        <section><h2>Beginner questions</h2><div className="visible-faq">{lesson.faqs.map((faq) => <div key={faq.question}><h3>{faq.question}</h3><p>{faq.answer}</p></div>)}</div></section>
        <section className="methodology"><h2>Methodology and sources</h2><p>Rule-dependent statements are kept separate from MahjDojo teaching advice and checked against the sources below. Table, league and tournament procedures can differ; the active ruleset controls. This lesson does not reproduce annual-card hands or layouts.</p><ul>{sources.map((source) => <li key={source.href}><a href={source.href} rel="external">{source.label}</a></li>)}</ul></section>
        <aside className="independence-note"><strong>Independent learning resource</strong><p>MahjDojo is independent and is not affiliated with or endorsed by the National Mah Jongg League. Obtain any required current annual card from its authorized publisher.</p></aside>
        <nav className="lesson-nav" aria-label="Lesson navigation">{lesson.previous ? <Link href={lesson.previous}>Previous lesson</Link> : <Link href="/learn">Learning hub</Link>}<Link className="button button--primary" href={lesson.practice}>Practice this topic</Link>{lesson.next ? <Link href={lesson.next}>Next lesson</Link> : <Link href="/guides">Related guides</Link>}</nav>
      </div></div></article>{schema.map((item, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }} />)}
  </SiteShell>;
}
