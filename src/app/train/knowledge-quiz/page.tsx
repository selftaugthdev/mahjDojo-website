import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { KnowledgeQuiz } from "@/components/knowledge-quiz";
import { SiteShell } from "@/components/site-shell";

export const metadata: Metadata = { title: "American Mahjong beginner knowledge quiz", description: "Check five American Mahjong beginner topics, read an explanation for every answer and get lesson recommendations. No account required.", alternates: { canonical: "/train/knowledge-quiz" } };
export default function QuizPage() { return <SiteShell><header className="page-hero compact"><div className="container lesson-measure"><Breadcrumbs items={[{label:"Home",href:"/"},{label:"Train",href:"/train"},{label:"Knowledge quiz"}]} /><p className="eyebrow">Free learning tool</p><h1>Beginner knowledge quiz</h1><p className="page-intro">Five questions with explanations and topic-level feedback. Your active attempt is kept only in this browser session. No account or email required.</p></div></header><section className="section quiz-section"><div className="container quiz-wrap"><KnowledgeQuiz /></div></section></SiteShell>; }
