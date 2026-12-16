import React from "react";
import { render, screen } from "@testing-library/react";
import App from "./App";

describe("App", () => {
  it("renders the profile heading and the four section titles", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", { name: "Maxi Gomez" })
    ).toBeInTheDocument();
    ["About Me", "Work Referrals", "Work Experience", "And now what"].forEach(
      (title) => {
        expect(screen.getByRole("heading", { name: title })).toBeInTheDocument();
      }
    );
  });

  it("does not render the React Query devtools", () => {
    const { container } = render(<App />);

    expect(container.querySelector(".tsqd-parent-container")).toBeNull();
    expect(
      screen.queryByRole("button", { name: /react query/i })
    ).not.toBeInTheDocument();
  });
});
