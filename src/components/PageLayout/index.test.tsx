/* Section wrappers expose only an id (no landmark role), so these tests query by it. */
/* eslint-disable testing-library/no-node-access, testing-library/no-container */
import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import PageLayout from ".";
import { profile } from "../../constants/profile";
import { sections } from "../../constants/sections";

const numberIn = (container: HTMLElement, id: string) =>
  within(container.querySelector(`#${id}`) as HTMLElement)
    .getByText(/^\d\d\.$/)
    .textContent;

const setup = (props = {}) => {
  const { container } = render(<PageLayout {...props} />);
  const scroller = screen.getByRole("main");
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
  container.querySelector(".header-container");

const sectionLinks = () =>
  within(screen.getByRole("navigation", { name: "Sections" })).getAllByRole("link");

const currentLinks = () =>
  sectionLinks()
    .filter((link) => link.hasAttribute("aria-current"))
    .map((link) => link.textContent);

describe("PageLayout", () => {
  it("numbers sections by their position in the declaration", () => {
    const [about, referrals, ...rest] = sections;

    const { container } = render(
      <PageLayout sections={[referrals, about, ...rest]} />
    );

    expect(numberIn(container, "work-referrals")).toBe("01.");
    expect(numberIn(container, "about")).toBe("02.");
    expect(numberIn(container, "work-experience")).toBe("03.");
    expect(numberIn(container, "personal-projects")).toBe("04.");
    expect(numberIn(container, "contact")).toBe("05.");
  });

  it("keeps the about wrapper hook around the About section", () => {
    const { container } = render(<PageLayout />);

    expect(
      container.querySelector(".about-container #about")
    ).toBeInTheDocument();
  });

  describe("landmarks", () => {
    it("has the name, role title and social links in the banner", () => {
      setup();
      const banner = within(screen.getByRole("banner"));
      expect(banner.getByRole("heading", { name: profile.name })).toBeInTheDocument();
      expect(banner.getByRole("heading", { name: profile.roleTitle })).toBeInTheDocument();
      expect(
        banner.getAllByRole("link").map((link) => link.getAttribute("aria-label"))
      ).toEqual(["GitHub", "LinkedIn", "Email (Outlook)", "Email (Gmail)"]);
    });

    it("has every section in the main landmark, in the declared order", () => {
      const { scroller } = setup();
      const titles = sections.map(({ title }) => title);
      expect(
        within(scroller)
          .getAllByRole("heading")
          .map((heading) => heading.textContent)
          .filter((text) => titles.includes(text as string))
      ).toEqual(titles);
    });

    it("orders the banner, the section links and the main landmark, none inside another", () => {
      setup();
      const ordered = [
        screen.getByRole("banner"),
        screen.getByRole("navigation", { name: "Sections" }),
        screen.getByRole("main"),
      ];
      ordered.slice(1).forEach((landmark, i) => {
        // Exactly "following": a nested element would also be "contained by".
        expect(ordered[i].compareDocumentPosition(landmark)).toBe(
          Node.DOCUMENT_POSITION_FOLLOWING
        );
      });
    });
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

    describe("after following a link", () => {
      const followToPageEnd = () => {
        const page = setup();
        layOut(page.scroller);
        userEvent.click(screen.getByRole("link", { name: "Work Experience" }));
        // The page ends before the title reaches the top.
        page.scroll(2600);
        return page;
      };

      it("keeps that section marked at the end of the page", () => {
        followToPageEnd();
        expect(currentLinks()).toEqual(["Work Experience"]);
      });

      it.each([
        ["the wheel", (scroller: HTMLElement) => fireEvent.wheel(scroller)],
        ["touch", (scroller: HTMLElement) => fireEvent.touchMove(scroller)],
        ["the keyboard", (scroller: HTMLElement) => fireEvent.keyDown(scroller, { key: "PageUp" })],
        ["the scrollbar", (scroller: HTMLElement) => fireEvent.mouseDown(scroller)],
      ])("marks the section being read once the visitor scrolls with %s", (_, input) => {
        const { scroller, scroll } = followToPageEnd();
        input(scroller);
        expect(currentLinks()).toEqual(["Work Experience"]);
        scroll(900);
        expect(currentLinks()).toEqual(["Work Referrals"]);
      });

      it("keeps it marked when opening a role moves the page", () => {
        const { scroller, scroll } = followToPageEnd();
        userEvent.click(within(scroller).getByRole("button", { name: /DevBase/ }));
        scroll(2599);
        expect(currentLinks()).toEqual(["Work Experience"]);
      });

      it.each(["{Enter}", "{space}"])("keeps it marked when a role is opened with Tab and %s", (key) => {
        const { scroller, scroll } = followToPageEnd();
        userEvent.tab();
        const role = within(scroller).getByRole("button", { name: /Arionkoder/ });
        expect(role).toHaveFocus();
        userEvent.keyboard(key);
        expect(role).toHaveAttribute("aria-expanded", "true");
        scroll(2599);
        expect(currentLinks()).toEqual(["Work Experience"]);
      });
    });
  });
});
