import { describe, expect, it } from "vitest";
import { lessons } from "@/content/lessons";
import { publicRoutes } from "./routes";

describe("public route inventory", () => {
  it("includes every published lesson once", () => {
    for (const lesson of lessons) expect(publicRoutes.filter((route) => route.path === lesson.path)).toHaveLength(1);
  });
  it("excludes private and draft paths", () => {
    expect(publicRoutes.some((route) => route.path.startsWith("/api/") || route.path.includes("preview") || route.path.includes("draft"))).toBe(false);
  });
});
