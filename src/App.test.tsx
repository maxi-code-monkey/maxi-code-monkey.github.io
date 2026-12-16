/* Section wrappers expose only an id (no landmark role), so these tests query by it. */
/* eslint-disable testing-library/no-node-access, testing-library/no-container */
import React from "react";
import { render, screen, within } from "@testing-library/react";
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

  it("lists the sections in order, numbered 01 to 04", () => {
    const { container } = render(<App />);

    const ordered = [
      ["about", "01.", "About Me"],
      ["work-referrals", "02.", "Work Referrals"],
      ["work-experience", "03.", "Work Experience"],
      ["contact", "04.", "And now what"],
    ];
    const sectionEls = ordered.map(
      ([id]) => container.querySelector(`#${id}`) as HTMLElement
    );

    sectionEls.forEach((el, i) => {
      expect(within(el).getByText(ordered[i][1])).toBeInTheDocument();
      expect(
        within(el).getByRole("heading", { name: ordered[i][2] })
      ).toBeInTheDocument();
    });
    for (let i = 1; i < sectionEls.length; i += 1) {
      expect(
        sectionEls[i - 1].compareDocumentPosition(sectionEls[i]) &
          Node.DOCUMENT_POSITION_FOLLOWING
      ).toBeTruthy();
    }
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
