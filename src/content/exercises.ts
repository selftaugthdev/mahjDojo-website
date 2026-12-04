import type { TileId } from "./tiles";

export type TileRecognitionExercise = {
  id: string;
  rulesetId: "american-mahjong";
  contentVersion: string;
  type: "identify-tile";
  skillCategory: "tile-recognition";
  difficulty: "beginner" | "advanced";
  question: string;
  tileId: TileId;
  choices: readonly string[];
  correctAnswer: string;
  explanation: string;
  estimatedDurationSeconds: number;
};

export const tileRecognitionPreview = [
  {
    id: "tr-preview-001",
    rulesetId: "american-mahjong",
    contentVersion: "1.0.0",
    type: "identify-tile",
    skillCategory: "tile-recognition",
    difficulty: "beginner",
    question: "Which tile family is this?",
    tileId: "am-dot-5",
    choices: ["Dots", "Bams", "Craks"],
    correctAnswer: "Dots",
    explanation: "Circular pips identify the Dots suit. Count the circles to find the rank: this is Five Dots.",
    estimatedDurationSeconds: 20
  },
  {
    id: "tr-preview-002",
    rulesetId: "american-mahjong",
    contentVersion: "1.0.0",
    type: "identify-tile",
    skillCategory: "tile-recognition",
    difficulty: "beginner",
    question: "Which tile family is this?",
    tileId: "am-bam-3",
    choices: ["Craks", "Bams", "Winds"],
    correctAnswer: "Bams",
    explanation: "Bams use bamboo-like strokes. Three strokes make this the Three Bams tile.",
    estimatedDurationSeconds: 20
  },
  {
    id: "tr-preview-003",
    rulesetId: "american-mahjong",
    contentVersion: "1.0.0",
    type: "identify-tile",
    skillCategory: "tile-recognition",
    difficulty: "beginner",
    question: "What kind of honor tile is this?",
    tileId: "am-wind-east",
    choices: ["Dragon", "Wind", "Flower"],
    correctAnswer: "Wind",
    explanation: "This is the East Wind. Winds are honor tiles and come in East, South, West and North.",
    estimatedDurationSeconds: 20
  }
] as const satisfies readonly TileRecognitionExercise[];
