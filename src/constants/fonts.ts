// The families are declared by the `@fontsource-variable` styles imported in `src/index.tsx`.
// Until they load, or without them, the system's own fonts show the text.

/** For the name, the headline, and the titles of sections, employers and projects. */
export const FONT_DISPLAY = '"Red Hat Display Variable", system-ui, sans-serif';

/** For everything that isn't in one of the other two. */
export const FONT_TEXT = '"Red Hat Text Variable", system-ui, sans-serif';

/** For section numbers, dates, technologies and labels. */
export const FONT_MONO = '"Red Hat Mono Variable", ui-monospace, Menlo, Consolas, monospace';
