import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LessonPage } from "@/components/lesson-page";
import { getLesson, lessons } from "@/content/lessons";

export function generateStaticParams() { return lessons.map((lesson) => ({ slug: lesson.id })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const lesson = getLesson((await params).slug); if (!lesson) return {};
  return { title: lesson.title, description: lesson.description, alternates: { canonical: lesson.path }, openGraph: { type: "article", title: lesson.title, description: lesson.description, url: lesson.path, images: ["/opengraph-image"] } };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) { const lesson = getLesson((await params).slug); if (!lesson) notFound(); return <LessonPage lesson={lesson} />; }
