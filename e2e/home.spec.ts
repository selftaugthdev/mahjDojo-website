import { expect, test } from "@playwright/test";

test("visitor completes the free tile exercise", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("From curious");
  await expect(page.getByRole("link", { name: "Start learning free" })).toHaveAttribute("href", "/learn/how-to-play-american-mahjong");
  await page.getByRole("link", { name: "Try a tile challenge" }).click();
  await expect(page.locator("#tile-challenge")).toBeInViewport();
  await page.getByRole("button", { name: "Dots" }).click();
  await expect(page.locator(".feedback")).toContainText("That’s it");
  await page.getByRole("button", { name: "Next tile" }).click();
  await page.getByRole("button", { name: "Bams" }).click();
  await page.getByRole("button", { name: "Next tile" }).click();
  await page.getByRole("button", { name: "Wind" }).click();
  await page.getByRole("button", { name: "See my result" }).click();
  await expect(page.getByText("You recognized 3 of 3 tiles.")).toBeVisible();
});

test("mobile navigation is usable", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile");
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Open navigation" });
  await trigger.click();
  const closeTrigger = page.getByRole("button", { name: "Close navigation" });
  await expect(closeTrigger).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Open navigation" })).toBeFocused();
});

test("small phone widths keep the homepage and quiz usable", async ({ page }) => {
  for (const width of [320, 375, 390]) {
    await page.setViewportSize({ width, height: width === 320 ? 480 : 667 });
    await page.goto("/");
    await expect(page.locator("body")).toHaveJSProperty("scrollWidth", width);
    await expect(page.getByRole("link", { name: "Start learning free" })).toBeVisible();
  }
  await page.goto("/train/knowledge-quiz");
  for (let index = 0; index < 5; index++) {
    const option = page.getByRole("button").filter({ hasText: index === 0 ? "Dots, Bams and Craks" : index === 1 ? "Before normal drawing and discarding" : index === 2 ? "Three identical tiles" : index === 3 ? "Confirm the governing rules before acting" : "A discard" }).first();
    await option.click();
    await page.getByRole("button", { name: index === 4 ? "See my results" : "Next question" }).click();
  }
  await expect(page.getByRole("button", { name: "Retry quiz" })).toBeVisible();
});
