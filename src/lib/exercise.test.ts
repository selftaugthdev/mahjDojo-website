import { describe, expect, it } from "vitest";
import { tileRecognitionPreview } from "@/content/exercises";
import { evaluateTileRecognition } from "./exercise";

describe("tile recognition evaluation", () => {
  const exercise = tileRecognitionPreview[0];
  it("accepts the configured correct answer", () => {
    expect(evaluateTileRecognition(exercise, "Dots").correct).toBe(true);
  });
  it("rejects a different choice while preserving educational feedback", () => {
    const result = evaluateTileRecognition(exercise, "Bams");
    expect(result.correct).toBe(false);
    expect(result.explanation).toContain("Circular pips");
  });
});
