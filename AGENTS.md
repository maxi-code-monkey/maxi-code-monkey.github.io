# AGENTS.md

Maxi Gomez's portfolio: a single page built with Create React App, TypeScript and MUI v5 (Emotion). It has no router and no backend.

## Workflow

- Branch from `master` and target it in PRs. `main` is stale, even if local `origin/HEAD` points there.
- **Merging to `master` deploys the live site**, https://maxi-code-monkey.github.io.
- `npm run lint` checks types and ESLint. One-shot tests: `npm test -- --watchAll=false [path] [-t "<name>"]`. The pre-commit hook runs both in full.
- Use npm, as CI does, although `yarn.lock` is also committed.
- Match the formatting of the file you are editing. Existing files don't follow `npm run format`, so running it buries the change in noise.
- ESLint reads the `react-app` config in `package.json`. `eslintrc.js` has no leading dot and is never loaded.
- Keep the globs in the npm scripts quoted, or the shell expands them and skips nested files.

## Where things live

- `src/modules/*`: the page sections.
- `src/components/*`: common components, one folder each:
  - `index.tsx`: the component.
  - `styles.ts`: its styles, if it has any of its own.
  - `types.ts`: once it needs more than one type or interface. A single one, usually `Props`, stays in `index.tsx`.
- `src/utils/*`: every custom hook and helper function:
  - Custom hooks: one file each, named after the hook, as `useInView.ts`.
  - Helper functions: grouped by subject when possible, as in `personalProjects.ts`.
- `src/constants/*`: every constant and static value, grouped by subject. The site's content is here too, so change text and facts here, not in the markup:
  - `sections.ts`: the sections, in order. Position sets the displayed number.
  - `profile.ts`: name, role, emails, links and career start years. Years of experience are derived from it.
  - `work-experiences.ts`, `quotes.ts`, `personal-projects.ts`: the entries of each section.
  - `tech-groups.ts`: every technology in a `stack` needs a group here. A test enforces it.
- `CONTEXT.md`: what "Work Experience" and "Personal Project" mean. Read it before adding an entry or naming something after them.

## Page layout

- The sections area is the scroll container. The window scrolls only in print, where everything flows across pages.
- The page reads as a commit history. The branch line runs down the left of the sections, outside the content from 1240px up, and `PageLayout` sets its place (`BRANCH_X`). Section titles and Work Experience cards draw their commits on it with `commit` (`src/utils/commitHistory.ts`).
- A commit is placed from the sections' content. An ancestor in between with a `transform` or a `position` takes it off the line, so entrances there use `fadeIn`, which doesn't move, instead of `fadeInUp`.
- Every section title is on the left. The last section gets the `HEAD` label through `isLast`, which each module passes to its `SectionTitle`.
- The header, sections and bottom bar share their side padding through `CONTENT_PADDING_X` (`src/constants/layout.ts`).
- `useSectionScroll` moves scroll and focus to a section's title, and keeps a followed link marked until the visitor scrolls.

## Personal Projects

- One project shows as a `ProjectPoster`. Two or more show as a mosaic of `ProjectCard`s.
- The order of the data is the order of importance, and `cardSizes` turns it into a grid without gaps.
- Large cards show the `summary` (about 200 characters) and the others the `tagline` (about 50). `posterFocus` is the part of the screenshot that stays in view when cropped.
- A project has two looks (`night` and `day` on every screen) or one (`image` on every screen). With one, there is no Night/Day switch.
- Types are in `src/modules/PersonalProjects/types.ts`, and helpers in `src/utils/personalProjects.ts`.
- `useCaseStudy` opens the case study and holds the Night/Day choice, for posters and cards alike. `useBackToClose` makes the Back button close it.
- Screenshots and recordings show made-up data, never a real account. Videos are 1280 × 800, and images that size or larger in the same ratio.
- Made-up projects belong in tests, through the section's `projects` prop, and never in the published data.

## Styling

- Each `styles.ts` exports `styles: Record<Key, SxProps<Theme>>`, used as `sx={styles.foo}`.
- There are two themes, Dark (the default) and Light, with the same colour roles (`PALETTES`, in `src/constants/theme.ts`). Ask the theme for a role and never check which one is active. `text.disabled` is the accent, and `secondary.dark` the surface colour, even in Light.
- `AppContext` owns the visitor's choice: it saves it, applies it to the document, and prints in Light. Components reach it through `useThemeMode`.
- The script in `public/index.html` repeats the storage key and the two page colours. Change them together.
- Text needs 4.5:1 of contrast on every background it's used on, in both themes.
- Fonts are served with the site, never from another one. Their families are in `src/constants/fonts.ts`: display for names and titles, mono for numbers, dates and technologies, and text for the rest.
- Decorative text, such as the signs and `HEAD`, stays out of the accessibility tree: `aria-hidden`, or `decorativeText` in CSS `content`.
- The theme's h1–h3 sizes sit in media queries that beat `sx`. A heading with its own size needs `variant="inherit"` and `component`.
- Dialogs render outside `ScopedCssBaseline`, so they set their own font and `border-box`.
- Entrances use `fadeInUp`, or `fadeIn` in the sections, with `useInView`. Sequences that play once use `playOnce` and `startAt`, with the finished state as the element's own styles. Self-starting motion ends within 5 seconds.
- `AppContext` finishes every animation before printing, because Firefox ignores print styles for them. Support `prefers-reduced-motion` (`src/constants/media-queries.ts`) and print in anything that moves or hides content. Browsers leave out backgrounds in print, so text must be readable without them.

## Tests

- Test what a visitor can see and do, through roles and accessible names. Tests sit next to their module or component.
- `src/App.test.tsx` asserts the real content, so changing sections or profile facts usually means updating it.
- jsdom has no `IntersectionObserver`: `useInView` starts visible there, and testing the observer means mocking it.
- For visual changes, also check 320, 600, 900 and 1280px, both themes, keyboard only, and print.

## Issues

Read these when the task involves them:

- `docs/agents/issue-tracker.md`: reading or changing GitHub issues with `gh`.
- `docs/agents/triage-labels.md`: applying a triage label.
- `docs/agents/domain.md`: using or changing `CONTEXT.md` and `docs/adr/`.
