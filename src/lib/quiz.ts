import type { QuizQuestion } from "@/content/quiz";

export type QuizAnswer = { questionId: string; answer: string };

export function scoreQuiz(questions: readonly QuizQuestion[], answers: readonly QuizAnswer[]) {
  return questions.reduce((score, question) => score + (answers.find((answer) => answer.questionId === question.id)?.answer === question.correctAnswer ? 1 : 0), 0);
}

export function quizRecommendations(questions: readonly QuizQuestion[], answers: readonly QuizAnswer[]) {
  const missed = questions.filter((question) => answers.find((answer) => answer.questionId === question.id)?.answer !== question.correctAnswer);
  const source = missed.length ? missed : questions.slice(0, 2);
  return [...new Map(source.map((question) => [question.lessonPath, { topic: question.topic, lessonPath: question.lessonPath }])).values()];
}

export function topicResults(questions: readonly QuizQuestion[], answers: readonly QuizAnswer[]) {
  const topics = [...new Set(questions.map((question) => question.topic))];
  return topics.map((topic) => { const matches = questions.filter((question) => question.topic === topic); return { topic, correct: matches.filter((question) => answers.find((answer) => answer.questionId === question.id)?.answer === question.correctAnswer).length, total: matches.length }; });
}
