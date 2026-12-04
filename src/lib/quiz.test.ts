import { describe, expect, it } from "vitest";
import { beginnerQuiz } from "@/content/quiz";
import { quizRecommendations, scoreQuiz, topicResults } from "./quiz";

describe("knowledge quiz", () => {
  it("scores deterministic answers", () => { const answers = beginnerQuiz.questions.map((question) => ({ questionId: question.id, answer: question.correctAnswer })); expect(scoreQuiz(beginnerQuiz.questions, answers)).toBe(beginnerQuiz.questions.length); });
  it("recommends the lesson for a missed topic only once", () => { const answers = beginnerQuiz.questions.slice(1).map((question) => ({ questionId: question.id, answer: question.correctAnswer })); expect(quizRecommendations(beginnerQuiz.questions, answers)).toEqual([{ topic: "tiles", lessonPath: "/learn/american-mahjong-tiles" }]); });
  it("reports topic-level totals", () => { const results = topicResults(beginnerQuiz.questions, []); expect(results.find((item) => item.topic === "game-flow")).toEqual({ topic: "game-flow", correct: 0, total: 2 }); });
});
