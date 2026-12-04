export type AnalyticsEvent =
  | { name: "landing_page_viewed"; path: string }
  | { name: "lesson_started"; lessonId: string; contentVersion: string }
  | { name: "lesson_completed"; lessonId: string; contentVersion: string }
  | { name: "exercise_started"; exerciseId: string; contentVersion: string }
  | { name: "exercise_answered"; exerciseId: string; correct: boolean }
  | { name: "exercise_completed"; exerciseId: string; score: number }
  | { name: "daily_challenge_completed"; challengeId: string; score: number }
  | { name: "assessment_completed"; assessmentId: string; resultCategory: string }
  | { name: "newsletter_signup"; source: string }
  | { name: "app_waitlist_signup"; source: string }
  | { name: "android_waitlist_signup"; source: string }
  | { name: "app_store_clicked"; placement: string }
  | { name: "shopping_quiz_started"; quizId: string }
  | { name: "shopping_quiz_completed"; quizId: string; resultCategory: string }
  | { name: "affiliate_link_clicked"; productId: string; partnerId: string };

export function track(event: AnalyticsEvent) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("mahjdojo:analytics", { detail: event }));
}
