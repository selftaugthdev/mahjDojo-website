import Ajv2020 from "ajv/dist/2020.js";
import { describe, expect, it } from "vitest";
import exerciseSchema from "../../content/schemas/exercise.schema.json";
import tileSchema from "../../content/schemas/tile.schema.json";
import exerciseContent from "../../content/exercises/v1/tile-recognition-preview.json";
import tileContent from "../../content/tiles/v1/american-mahjong.json";

describe("portable content schemas", () => {
  const ajv = new Ajv2020({ allErrors: true });

  it("validates every Phase 0 tile identity", () => {
    const validate = ajv.compile(tileSchema);
    for (const tile of tileContent.tiles) {
      expect(validate(tile), JSON.stringify(validate.errors)).toBe(true);
    }
  });

  it("validates every Phase 0 exercise", () => {
    const validate = ajv.compile(exerciseSchema);
    for (const exercise of exerciseContent.exercises) {
      expect(validate(exercise), JSON.stringify(validate.errors)).toBe(true);
    }
  });
});
