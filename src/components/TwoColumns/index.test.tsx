/* Section wrappers expose only an id (no landmark role), so these tests query by it. */
/* eslint-disable testing-library/no-node-access, testing-library/no-container */
import React from "react";
import { render, within } from "@testing-library/react";

import TwoColumns from ".";
import { sections } from "../../constants/sections";

const numberIn = (container: HTMLElement, id: string) =>
  within(container.querySelector(`#${id}`) as HTMLElement)
    .getByText(/^\d\d\.$/)
    .textContent;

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
});
