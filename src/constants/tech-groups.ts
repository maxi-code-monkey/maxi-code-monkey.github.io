/** Display order of the stack groups, and which technologies belong to each. */
const TECH_GROUPS: Array<{ label: string; items: string[] }> = [
  { label: 'Frontend', items: ['ReactJS', 'NextJS', 'TypeScript', 'Tailwind', 'MUI', 'SCSS', 'SASS'] },
  { label: 'Backend', items: ['NodeJS', 'MongoDB', 'Redis', 'Postgres', 'Supabase', 'Drizzle'] },
  { label: 'Platform', items: ['AWS', 'Contentful'] },
  { label: 'Testing', items: ['Jest', 'Vitest'] },
];

export interface TechGroup {
  label: string;
  items: string[];
}

/** Splits a stack into labelled groups. Technologies not listed above land in "Other". */
export const groupStack = (stack: string[]): TechGroup[] => {
  const known = TECH_GROUPS.map(({ label, items }) => ({
    label,
    items: stack.filter((tech) => items.includes(tech)),
  }));
  const other = stack.filter((tech) => !TECH_GROUPS.some(({ items }) => items.includes(tech)));

  return [...known, { label: 'Other', items: other }].filter(({ items }) => items.length > 0);
};
