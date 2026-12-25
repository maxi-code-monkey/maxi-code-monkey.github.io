import { TECH_GROUPS, TechGroup } from '../constants/tech-groups';

/** Splits a stack into labelled groups. Technologies not listed in `TECH_GROUPS` land in "Other". */
export const groupStack = (stack: string[]): TechGroup[] => {
  const known = TECH_GROUPS.map(({ label, items }) => ({
    label,
    items: stack.filter((tech) => items.includes(tech)),
  }));
  const other = stack.filter((tech) => !TECH_GROUPS.some(({ items }) => items.includes(tech)));

  return [...known, { label: 'Other', items: other }].filter(({ items }) => items.length > 0);
};
