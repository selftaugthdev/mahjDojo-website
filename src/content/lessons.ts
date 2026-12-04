import lessonData from "../../content/lessons/v1/phase1-lessons.json";

export type Lesson = (typeof lessonData.lessons)[number];
export const lessons = lessonData.lessons;
export const lessonsReviewedAt = lessonData.reviewedAt;
export function getLesson(id: string) { return lessons.find((lesson) => lesson.id === id); }
