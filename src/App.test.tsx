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

  it("uses one role title across sections", () => {
    render(<App />);

    expect(screen.getAllByText(/Senior Frontend Engineer/)).toHaveLength(2);
  });

  it("points every email link at the profile addresses", () => {
    render(<App />);

    const hrefs = screen
      .getAllByRole("link")
      .map((link) => link.getAttribute("href"))
      .filter((href) => href?.startsWith("mailto:"));

    expect(hrefs.sort()).toEqual([
      "mailto:maxi.gomez.tumini@gmail.com",
      "mailto:maxi.gomez.tumini@live.com",
      "mailto:maxi.gomez.tumini@live.com",
    ]);
  });

  it("derives years of experience from the start year", () => {
    jest.useFakeTimers().setSystemTime(new Date("2030-06-15"));
    try {
      render(<App />);

      expect(
        screen.getByText(/as a Software Engineer for 19 years now/)
      ).toBeInTheDocument();
      expect(screen.getByText(/for the last 14 years/)).toBeInTheDocument();
      expect(screen.getByText(/ever since 2011/)).toBeInTheDocument();
      expect(screen.getByText(/back in 2011\. 5 years later/)).toBeInTheDocument();
    } finally {
      jest.useRealTimers();
    }
  });

  it("does not render the React Query devtools", () => {
    const { container } = render(<App />);

    expect(container.querySelector(".tsqd-parent-container")).toBeNull();
    expect(
      screen.queryByRole("button", { name: /react query/i })
    ).not.toBeInTheDocument();
  });
});
