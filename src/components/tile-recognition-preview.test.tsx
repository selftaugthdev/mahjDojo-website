import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { TileRecognitionPreview } from "./tile-recognition-preview";

describe("TileRecognitionPreview", () => {
  it("gives immediate explanatory feedback", async () => {
    const user = userEvent.setup();
    render(<TileRecognitionPreview />);
    await user.click(screen.getByRole("button", { name: "Bams" }));
    expect(screen.getByRole("status")).toHaveTextContent("Not quite");
    expect(screen.getByRole("status")).toHaveTextContent("Circular pips");
  });
});
