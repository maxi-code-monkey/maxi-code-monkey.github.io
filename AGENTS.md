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
- Some older files predate these rules, such as `PageLayout/useSectionScroll.ts`, `LaunchIllustration/stages.ts` and `SecretSantaDiagram/arrangements.ts`. Follow the rules in new code, and move old files only when asked.

## Page layout

- The sections area is the scroll container. The window scrolls only in print, where everything flows across pages.
- Section titles alternate sides, starting on the left, and the last is centred. Each module's `styles.ts` sets its side, so adding or moving a section means checking the ones after it.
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
- Take colours from the theme (`src/utils/theme.ts`).
- The theme's h1–h3 sizes sit in media queries that beat `sx`. A heading with its own size needs `variant="inherit"` and `component`.
- Dialogs render outside `ScopedCssBaseline`, so they set their own font and `border-box`.
- Entrances use `fadeInUp` with `useInView`. Sequences that play once use `playOnce` and `startAt`, with the finished state as the element's own styles. Self-starting motion ends within 5 seconds.
- Support `prefers-reduced-motion` and print in anything that moves or hides content. Browsers leave out backgrounds in print, so text must be readable without them.

## Tests

- Test what a visitor can see and do, through roles and accessible names. Tests sit next to their module or component.
- `src/App.test.tsx` asserts the real content, so changing sections or profile facts usually means updating it.
- jsdom has no `IntersectionObserver`: `useInView` starts visible there, and testing the observer means mocking it.
- For visual changes, also check 320, 600, 900 and 1280px, keyboard only, and print.

## Issues

Read these when the task involves them:

- `docs/agents/issue-tracker.md`: reading or changing GitHub issues with `gh`.
- `docs/agents/triage-labels.md`: applying a triage label.
- `docs/agents/domain.md`: using or changing `CONTEXT.md` and `docs/adr/`.
