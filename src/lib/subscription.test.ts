import { describe, expect, it } from "vitest";
import { subscribeSchema } from "./subscription";

describe("subscribe request validation", () => {
  it("requires a valid email and explicit consent", () => {
    expect(subscribeSchema.safeParse({ email: "learner@example.com", source: "newsletter", consent: true }).success).toBe(true);
    expect(subscribeSchema.safeParse({ email: "not-an-email", source: "newsletter", consent: true }).success).toBe(false);
    expect(subscribeSchema.safeParse({ email: "learner@example.com", source: "newsletter", consent: false }).success).toBe(false);
  });
});
