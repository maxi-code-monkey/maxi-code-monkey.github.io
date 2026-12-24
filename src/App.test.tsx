/* Section wrappers expose only an id (no landmark role), so these tests query by it. */
/* eslint-disable testing-library/no-node-access, testing-library/no-container */
import React from "react";
import { render, screen, within } from "@testing-library/react";
import App from "./App";

const expectPlainLink = (link: HTMLElement) => {
  // Inside it or beside it.
  expect(
    within(link.parentElement as HTMLElement).queryByRole("button")
  ).not.toBeInTheDocument();
  expect(link.closest("button")).toBeNull();
};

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

    expect(screen.getAllByText(/Senior Web Developer/)).toHaveLength(2);
  });

  it("introduces Maxi with a headline that reads as one sentence, and a line of facts", () => {
    const { container } = render(<App />);

    // Each word of the headline is its own element, so look at whole paragraphs.
    const paragraphs = Array.from(container.querySelectorAll("#about p")).map(
      (paragraph) => paragraph.textContent
    );

    expect(paragraphs).toContain(
      "Hi, I'm Maxi. I build web apps from idea to launch."
    );
    expect(paragraphs).toContain(
      "Senior Web Developer, writing software since 2011 and working mainly with ReactJS since 2016."
    );
  });

  it("offers scheduling a meeting as a link that opens in a new tab", () => {
    render(<App />);

    const link = screen.getByRole("link", {
      name: "Schedule a meeting (opens in a new tab)",
    });

    expect(link).toHaveAttribute(
      "href",
      "https://calendly.com/maxi-gomez-tumini/30min"
    );
    expect(link).toHaveAttribute("target", "_blank");
    expectPlainLink(link);
  });

  it("offers the resume as a link that downloads it under a clear name", () => {
    render(<App />);

    const link = screen.getByRole("link", { name: "Download my resume (PDF)" });

    expect(link).toHaveAttribute("href", expect.stringMatching(/\.pdf$/));
    expect(link).toHaveAttribute("download", "Maximiliano_Gomez.pdf");
    expect(link).not.toHaveAttribute("target");
    expectPlainLink(link);
  });

  it("keeps the hero's illustration out of the accessibility tree", () => {
    render(<App />);

    ["Idea", "Design", "Build", "Launch", "Live"].forEach((label) => {
      expect(
        screen.getByText(label).closest('[aria-hidden="true"]')
      ).not.toBeNull();
    });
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

  it("opens email links without a new tab", () => {
    render(<App />);

    const emailLinks = screen
      .getAllByRole("link")
      .filter((link) => link.getAttribute("href")?.startsWith("mailto:"));

    expect(emailLinks).toHaveLength(3);
    emailLinks.forEach((link) => expect(link).not.toHaveAttribute("target"));
  });

  it("offers Say Hello! as a link, with no button inside, beside or around it", () => {
    render(<App />);

    expectPlainLink(screen.getByRole("link", { name: "Say Hello!" }));
  });

  it("derives years of experience from the start year", () => {
    jest.useFakeTimers().setSystemTime(new Date("2030-06-15"));
    try {
      render(<App />);

      expect(
        screen.getByText(/as a Software Engineer for 19 years now/)
      ).toBeInTheDocument();
      expect(screen.getByText(/for the last 14 years/)).toBeInTheDocument();
      expect(screen.getByText(/writing software since 2011/)).toBeInTheDocument();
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
