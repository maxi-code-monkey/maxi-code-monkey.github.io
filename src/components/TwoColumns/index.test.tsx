/* Section wrappers expose only an id (no landmark role), so these tests query by it. */
/* eslint-disable testing-library/no-node-access, testing-library/no-container */
import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import TwoColumns from ".";
import { sections } from "../../constants/sections";

const numberIn = (container: HTMLElement, id: string) =>
  within(container.querySelector(`#${id}`) as HTMLElement)
    .getByText(/^\d\d\.$/)
    .textContent;

const setup = (props = {}) => {
  const { container } = render(<TwoColumns {...props} />);
  const scroller = container.querySelector(".right-column") as HTMLElement;
  const scrollTo = jest.fn();
  scroller.scrollTo = scrollTo;
  const scroll = (top: number) => {
    scroller.scrollTop = top;
    fireEvent.scroll(scroller);
  };
  return { container, scroller, scroll, scrollTo };
};

/** jsdom has no layout: places section titles 1000px apart in a 600px tall scroll container. */
const layOut = (scroller: HTMLElement) => {
  Object.defineProperty(scroller, "clientHeight", { value: 600 });
  Object.defineProperty(scroller, "scrollHeight", { value: 3200 });
  sections.forEach(({ title }, index) => {
    const heading = within(scroller).getByRole("heading", { name: title });
    heading.getBoundingClientRect = () =>
      ({ top: index * 1000 - scroller.scrollTop } as DOMRect);
  });
};

const header = (container: HTMLElement) =>
  container.querySelector(".main-info-container");

const sectionLinks = () =>
  within(screen.getByRole("navigation", { name: "Sections" })).getAllByRole("link");

const currentLinks = () =>
  sectionLinks()
    .filter((link) => link.hasAttribute("aria-current"))
    .map((link) => link.textContent);

describe("TwoColumns", () => {
  it("numbers sections by their position in the declaration", () => {
    const [about, referrals, ...rest] = sections;

    const { container } = render(
      <TwoColumns sections={[referrals, about, ...rest]} />
    );

    expect(numberIn(container, "work-referrals")).toBe("01.");
    expect(numberIn(container, "about")).toBe("02.");
    expect(numberIn(container, "work-experience")).toBe("03.");
    expect(numberIn(container, "contact")).toBe("04.");
  });

  it("keeps the about wrapper hook around the About section", () => {
    const { container } = render(<TwoColumns />);

    expect(
      container.querySelector(".about-container #about")
    ).toBeInTheDocument();
  });

  describe("header", () => {
    it("is full on first render", () => {
      const { container } = setup();
      expect(header(container)).not.toHaveClass("compact");
    });

    it("becomes compact past the upper threshold and stays so between the two", () => {
      const { container, scroll } = setup();
      scroll(17);
      expect(header(container)).toHaveClass("compact");
      scroll(10);
      expect(header(container)).toHaveClass("compact");
    });

    it("is full again back at the top", () => {
      const { container, scroll } = setup();
      scroll(300);
      scroll(4);
      expect(header(container)).not.toHaveClass("compact");
    });

    it("stays full for a small offset", () => {
      const { container, scroll } = setup();
      scroll(16);
      expect(header(container)).not.toHaveClass("compact");
    });

    it("keeps the name and the four social links in both states", () => {
      const { container, scroll } = setup();
      const expectContent = () => {
        expect(screen.getByRole("heading", { name: "Maxi Gomez" })).toBeInTheDocument();
        ["GitHub", "LinkedIn", "Email (Outlook)", "Email (Gmail)"].forEach((name) => {
          expect(screen.getByRole("link", { name })).toBeInTheDocument();
        });
      };
      expectContent();
      scroll(300);
      expect(header(container)).toHaveClass("compact");
      expectContent();
    });
  });

  describe("section links", () => {
    it("has one per declared section, in the declared order", () => {
      const reordered = [...sections].reverse();
      setup({ sections: reordered });
      expect(sectionLinks().map((link) => link.textContent)).toEqual(
        reordered.map(({ title }) => title)
      );
      expect(sectionLinks().map((link) => link.getAttribute("href"))).toEqual(
        reordered.map(({ id }) => `#${id}`)
      );
    });

    it("scrolls to the section and moves focus to its title", () => {
      const { scroller, scroll, scrollTo } = setup();
      layOut(scroller);
      scroll(500);
      userEvent.click(screen.getByRole("link", { name: "Work Experience" }));
      expect(scrollTo).toHaveBeenCalledWith(expect.objectContaining({ top: 1976 }));
      expect(screen.getByRole("heading", { name: "Work Experience" })).toHaveFocus();
    });

    it("scrolls all the way up for the first section", () => {
      const { scroller, scroll, scrollTo } = setup();
      layOut(scroller);
      scroll(1500);
      userEvent.click(screen.getByRole("link", { name: "About Me" }));
      expect(scrollTo).toHaveBeenCalledWith(expect.objectContaining({ top: 0 }));
    });

    it("marks the section being read, and the last one at the end of the page", () => {
      const { scroller, scroll } = setup();
      layOut(scroller);
      scroll(0);
      expect(currentLinks()).toEqual(["About Me"]);
      // The upper third of the 600px container ends at 200px.
      scroll(799);
      expect(currentLinks()).toEqual(["About Me"]);
      scroll(800);
      expect(currentLinks()).toEqual(["Work Referrals"]);
      // "And now what" is still 400px down, below the upper third, but nothing follows it.
      scroll(2600);
      expect(currentLinks()).toEqual(["And now what"]);
    });
  });
});
