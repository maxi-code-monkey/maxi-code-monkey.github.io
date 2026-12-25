export interface TechGroup {
  label: string;
  items: string[];
}

/** Display order of the stack groups, and which technologies belong to each. */
export const TECH_GROUPS: TechGroup[] = [
  { label: 'Frontend', items: ['ReactJS', 'NextJS', 'TypeScript', 'Tailwind', 'MUI', 'SCSS', 'SASS'] },
  { label: 'Backend', items: ['NodeJS', 'MongoDB', 'Redis', 'Postgres', 'Supabase', 'Drizzle'] },
  { label: 'Platform', items: ['AWS', 'Contentful'] },
  { label: 'Testing', items: ['Jest', 'Vitest'] },
];
