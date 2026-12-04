import type { TileRecognitionExercise } from "@/content/exercises";

export type Evaluation = { correct: boolean; explanation: string };

export function evaluateTileRecognition(
  exercise: TileRecognitionExercise,
  answer: string
): Evaluation {
  return {
    correct: answer === exercise.correctAnswer,
    explanation: exercise.explanation
  };
}
