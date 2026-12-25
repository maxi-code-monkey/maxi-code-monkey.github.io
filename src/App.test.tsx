/* Section wrappers expose only an id (no landmark role), so these tests query by it. */
/* eslint-disable testing-library/no-node-access, testing-library/no-container */
import React from "react";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

const expectPlainLink = (link: HTMLElement) => {
  // Inside it or beside it.
  expect(
    within(link.parentElement as HTMLElement).queryByRole("button")
  ).not.toBeInTheDocument();
  expect(link.closest("button")).toBeNull();
};

// One test's choice of theme must not reach the next.
const forgetTheme = () => {
  window.localStorage.clear();
  document.documentElement.removeAttribute("style");
};

beforeEach(forgetTheme);
afterEach(forgetTheme);

describe("App", () => {
  it("renders the profile heading and the five section titles", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", { name: "Maxi Gomez" })
    ).toBeInTheDocument();
    [
      "About Me",
      "Work Referrals",
      "Work Experience",
      "Personal Projects",
      "And now what",
    ].forEach((title) => {
      expect(screen.getByRole("heading", { name: title })).toBeInTheDocument();
    });
  });

  it("lists the sections in order, numbered 01 to 05", () => {
    const { container } = render(<App />);

    const ordered = [
      ["about", "01.", "About Me"],
      ["work-referrals", "02.", "Work Referrals"],
      ["work-experience", "03.", "Work Experience"],
      ["personal-projects", "04.", "Personal Projects"],
      ["contact", "05.", "And now what"],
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

  describe("Personal Projects", () => {
    it("shows the project's name and summary, and links to the live app", () => {
      render(<App />);

      const poster = within(screen.getByRole("article", { name: "Secret Santa" }));

      expect(
        poster.getByRole("heading", { name: "Secret Santa", level: 3 })
      ).toBeInTheDocument();
      expect(
        poster.getByText(/^A gift exchange app for families and friends/)
      ).toBeInTheDocument();
      const link = poster.getByRole("link", {
        name: "Visit Secret Santa (opens in a new tab)",
      });
      expect(link).toHaveAttribute("href", "https://maxi-secret-santa.vercel.app/");
      expect(link).toHaveAttribute("target", "_blank");
    });

    const openButton = () =>
      screen.getByRole("button", { name: "See how it's built" });

    const openCaseStudy = () => {
      userEvent.click(openButton());
      return screen.getByRole("dialog", { name: "Secret Santa" });
    };

    const expectClosed = async () => {
      await waitFor(() =>
        expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
      );
      expect(openButton()).toHaveFocus();
    };

    it("tells which project the case study button belongs to", () => {
      render(<App />);

      expect(openButton()).toHaveAccessibleDescription("Secret Santa");
    });

    it("keeps the case study out of the page until it is opened", () => {
      render(<App />);

      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
      expect(screen.queryByText("A safe draw")).not.toBeInTheDocument();
      expect(screen.queryByText("How I built it")).not.toBeInTheDocument();
      expect(
        screen.queryByRole("img", { name: /^A postcard inviting Juan/ })
      ).not.toBeInTheDocument();
    });

    it("opens a case study with the whole story", () => {
      render(<App />);

      const dialog = openCaseStudy();
      const caseStudy = within(dialog);

      expect(dialog).toHaveFocus();
      expect(caseStudy.getByText("2026")).toBeInTheDocument();
      expect(
        caseStudy.getByText(
          "Built for my family's gift exchange, with 10 to 12 people."
        )
      ).toBeInTheDocument();
      expect(
        caseStudy.getByRole("link", {
          name: "Visit Secret Santa (opens in a new tab)",
        })
      ).toHaveAttribute("href", "https://maxi-secret-santa.vercel.app/");
      expect(
        caseStudy.queryByRole("link", { name: /^Source/ })
      ).not.toBeInTheDocument();
      ["One way in", "A safe draw", "Domain first", "How I built it"].forEach(
        (name) => {
          expect(caseStudy.getByRole("heading", { name })).toBeInTheDocument();
        }
      );
      expect(
        caseStudy.getByText(/Every read and write goes through one set of services/)
      ).toBeInTheDocument();
      expect(
        caseStudy.getByText(/Claude wrote much of the code with me/)
      ).toBeInTheDocument();
      [
        "NextJS",
        "ReactJS",
        "TypeScript",
        "Tailwind",
        "Postgres",
        "Supabase",
        "Drizzle",
        "Vitest",
      ].forEach((tech) => {
        // The diagram also names some of them.
        expect(caseStudy.getAllByText(tech).length).toBeGreaterThan(0);
      });
      expect(
        caseStudy.getByRole("img", {
          name: /^Architecture: the browser calls the API/,
        })
      ).toBeInTheDocument();
      expect(
        caseStudy.getAllByRole("figure").map((figure) => figure.textContent)
      ).toEqual(["Invitation", "New event", "Event details", "Wishlist"]);
      expect(
        caseStudy.getAllByRole("img", { name: /\(Night theme\)$/ })
      ).toHaveLength(4);
    });

    it("closes with the Close button and returns focus", async () => {
      render(<App />);

      const dialog = openCaseStudy();
      userEvent.click(within(dialog).getByRole("button", { name: "Close" }));

      await expectClosed();
    });

    it("closes with Escape and returns focus", async () => {
      render(<App />);

      openCaseStudy();
      userEvent.keyboard("{esc}");

      await expectClosed();
    });

    it("closes with the browser's Back button and returns focus", async () => {
      render(<App />);
      const address = window.location.href;

      openCaseStudy();
      expect(window.location.href).toBe(address);
      window.history.back();

      await expectClosed();
    });

    it("leaves no extra step behind when it is closed on the page", async () => {
      window.history.pushState("the page", "");
      render(<App />);

      openCaseStudy();
      expect(window.history.state).not.toBe("the page");
      userEvent.keyboard("{esc}");

      await waitFor(() => expect(window.history.state).toBe("the page"));
      await expectClosed();
    });

    it("stays closed when the visitor goes forward", async () => {
      window.history.pushState("the page", "");
      render(<App />);
      openCaseStudy();
      window.history.back();
      await expectClosed();

      window.history.forward();

      await waitFor(() => expect(window.history.state).not.toBe("the page"));
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });

    it("shares the Night or Day choice between the poster and the case study", async () => {
      render(<App />);
      const night = screen.getByRole("button", { name: "Night" });
      const day = screen.getByRole("button", { name: "Day" });
      expect(night).toHaveAttribute("aria-pressed", "true");

      userEvent.click(day);

      expect(day).toHaveAttribute("aria-pressed", "true");
      expect(night).toHaveAttribute("aria-pressed", "false");
      expect(
        screen.getByRole("img", { name: /^A wishlist .*\(Day theme\)$/ })
      ).toBeInTheDocument();

      const caseStudy = within(openCaseStudy());
      expect(
        caseStudy.getAllByRole("img", { name: /\(Day theme\)$/ })
      ).toHaveLength(4);

      userEvent.click(caseStudy.getByRole("button", { name: "Night" }));
      userEvent.keyboard("{esc}");
      await expectClosed();
      expect(
        screen.getByRole("img", { name: /^A wishlist .*\(Night theme\)$/ })
      ).toBeInTheDocument();
    });

    describe("videos", () => {
      const VIDEOS = [
        /^Juan opens the postcard/,
        /^Maria fills in the letter/,
        /^Maria runs the draw/,
        /^Maria writes a wish/,
      ];

      const captions = (dialog: HTMLElement) =>
        within(dialog)
          .getAllByRole("figure")
          .map((figure) => figure.textContent);

      const screenshots = (dialog: HTMLElement, theme: string) =>
        within(dialog).queryAllByRole("img", { name: new RegExp(`\\(${theme} theme\\)$`) });

      it("starts on images, with no video in the page", () => {
        render(<App />);

        const dialog = openCaseStudy();

        const media = within(within(dialog).getByRole("group", { name: "Media" }));
        expect(media.getByRole("button", { name: "Images" })).toHaveAttribute(
          "aria-pressed",
          "true"
        );
        expect(media.getByRole("button", { name: "Videos" })).toHaveAttribute(
          "aria-pressed",
          "false"
        );
        VIDEOS.forEach((name) => {
          expect(screen.queryByLabelText(name)).not.toBeInTheDocument();
        });
      });

      it("replaces the screenshots with videos that wait to be played", () => {
        render(<App />);
        const dialog = openCaseStudy();

        userEvent.click(within(dialog).getByRole("button", { name: "Videos" }));

        expect(captions(dialog)).toEqual([
          "Accepting an invitation",
          "Creating an event",
          "Running the draw",
          "Adding a wish",
        ]);
        VIDEOS.forEach((name) => {
          const video = within(dialog).getByLabelText(name);
          expect(video).toHaveAttribute("controls");
          expect(video).toHaveAttribute("playsinline");
          expect(video).not.toHaveAttribute("autoplay");
        });
        expect(screenshots(dialog, "Night")).toHaveLength(0);
        expect(
          within(dialog).queryByRole("group", { name: "Screenshot theme" })
        ).not.toBeInTheDocument();
      });

      it("goes back to the screenshots in the theme chosen before", () => {
        render(<App />);
        const dialog = openCaseStudy();
        userEvent.click(within(dialog).getByRole("button", { name: "Day" }));
        userEvent.click(within(dialog).getByRole("button", { name: "Videos" }));

        userEvent.click(within(dialog).getByRole("button", { name: "Images" }));

        expect(captions(dialog)).toEqual([
          "Invitation",
          "New event",
          "Event details",
          "Wishlist",
        ]);
        expect(screenshots(dialog, "Day")).toHaveLength(4);
        expect(within(dialog).getByRole("button", { name: "Day" })).toHaveAttribute(
          "aria-pressed",
          "true"
        );
      });

      it("starts on images again when it is reopened", async () => {
        render(<App />);
        userEvent.click(
          within(openCaseStudy()).getByRole("button", { name: "Videos" })
        );
        userEvent.keyboard("{esc}");
        await expectClosed();

        expect(screenshots(openCaseStudy(), "Night")).toHaveLength(4);
      });

      it("pauses a video when another one starts", () => {
        // jsdom doesn't play media.
        const paused: unknown[] = [];
        const pause = jest
          .spyOn(window.HTMLMediaElement.prototype, "pause")
          .mockImplementation(function pauseVideo(this: HTMLMediaElement) {
            paused.push(this);
          });
        render(<App />);
        const dialog = openCaseStudy();
        userEvent.click(within(dialog).getByRole("button", { name: "Videos" }));
        const [first, second] = VIDEOS.map((name) =>
          within(dialog).getByLabelText(name)
        );

        fireEvent.play(first);
        fireEvent.play(first);
        expect(paused).toEqual([]);

        fireEvent.play(second);
        expect(paused).toEqual([first]);
        pause.mockRestore();
      });
    });
  });

  describe("theme", () => {
    const toLight = () => screen.getByRole("button", { name: "Switch to light theme" });
    const toDark = () => screen.getByRole("button", { name: "Switch to dark theme" });
    const colorScheme = () => document.documentElement.style.colorScheme;

    it("is dark for a first visit, and offers light", () => {
      render(<App />);

      expect(toLight()).toBeInTheDocument();
      expect(colorScheme()).toBe("dark");
    });

    it("switches to light and back, and keeps focus on the switch", () => {
      render(<App />);

      userEvent.click(toLight());
      expect(toDark()).toHaveFocus();
      expect(colorScheme()).toBe("light");

      userEvent.click(toDark());
      expect(toLight()).toHaveFocus();
      expect(colorScheme()).toBe("dark");
    });

    it("remembers the choice for the next visit", () => {
      const { unmount } = render(<App />);
      userEvent.click(toLight());
      unmount();
      document.documentElement.removeAttribute("style");

      render(<App />);

      expect(toDark()).toBeInTheDocument();
      expect(colorScheme()).toBe("light");
    });

    it("is dark when the saved choice is unknown", () => {
      const { unmount } = render(<App />);
      userEvent.click(toLight());
      unmount();
      Object.keys(window.localStorage).forEach((key) =>
        window.localStorage.setItem(key, "sepia")
      );
      expect(window.localStorage).toHaveLength(1);

      render(<App />);

      expect(toLight()).toBeInTheDocument();
      expect(colorScheme()).toBe("dark");
    });

    it("still switches when the browser blocks storage", () => {
      const block = () => {
        throw new Error("Storage is blocked");
      };
      const blocked = [
        jest.spyOn(Storage.prototype, "getItem").mockImplementation(block),
        jest.spyOn(Storage.prototype, "setItem").mockImplementation(block),
      ];
      try {
        render(<App />);

        userEvent.click(toLight());

        expect(toDark()).toBeInTheDocument();
        expect(colorScheme()).toBe("light");
      } finally {
        blocked.forEach((spy) => spy.mockRestore());
      }
    });

    it("keeps an open Work Experience card open", () => {
      render(<App />);
      const card = screen.getByRole("button", { name: /DevBase/ });
      userEvent.click(card);

      userEvent.click(toLight());

      expect(card).toBeInTheDocument();
      expect(card).toHaveAttribute("aria-expanded", "true");
    });

    it("prints in light without changing the visitor's choice", () => {
      const { unmount } = render(<App />);

      fireEvent(window, new Event("beforeprint"));
      expect(colorScheme()).toBe("light");
      fireEvent(window, new Event("afterprint"));
      expect(colorScheme()).toBe("dark");

      unmount();
      render(<App />);
      expect(toLight()).toBeInTheDocument();
    });
  });

  it("does not render the React Query devtools", () => {
    const { container } = render(<App />);

    expect(container.querySelector(".tsqd-parent-container")).toBeNull();
    expect(
      screen.queryByRole("button", { name: /react query/i })
    ).not.toBeInTheDocument();
  });
});
