import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { KnowledgeQuiz } from "./knowledge-quiz";

describe("KnowledgeQuiz", () => {
  beforeEach(() => sessionStorage.clear());
  it("announces feedback and supports retry", async () => { const user = userEvent.setup(); render(<KnowledgeQuiz />); const choice = await screen.findByRole("button", { name: "Dots, Bams and Craks" }); await user.click(choice); expect(screen.getByRole("status")).toHaveTextContent("Correct"); for (let i = 0; i < 5; i++) { const next = screen.queryByRole("button", { name: i === 4 ? "See my results" : "Next question" }); if (next) await user.click(next); if (i < 4) { const enabled = screen.getAllByRole("button").find((button) => !button.hasAttribute("disabled")); if (enabled && !enabled.textContent?.includes("Next")) await user.click(enabled); } } expect(await screen.findByRole("button", { name: "Retry quiz" })).toBeInTheDocument(); await user.click(screen.getByRole("button", { name: "Retry quiz" })); expect(screen.getByText("Question 1 of 5")).toBeInTheDocument(); });
});
