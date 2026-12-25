# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Personal portfolio site (single page) built with Create React App + TypeScript, served from GitHub Pages at https://maxi-code-monkey.github.io. UI is MUI v5 with Emotion; there is no router and no backend.

## Commands

Both `package-lock.json` and `yarn.lock` are committed; npm is what the README uses.

- `npm start`: dev server on http://localhost:3000; `npm run build` outputs to `build/`
- `npm run lint`: `tsc --noEmit`, then ESLint, both over all of `src`. `npm run lint:fix` autofixes; `npm run format` runs Prettier over `src`. Keep the globs in these scripts quoted, otherwise the shell expands them and skips nested files.
- `npm test`: Jest via react-scripts (watch mode). One-shot: `npm test -- --watchAll=false`; single file or test: `npm test -- --watchAll=false src/components/Quotes` or `-t "<name>"`.
- `npm run deploy`: builds and pushes `build/` to the `gh-pages` branch, which is the live site. `.github/workflows/deploy.yml` runs lint, tests and this script on every push to `master`, so merging a PR deploys it. CI builds treat ESLint warnings as errors.

The Husky pre-commit hook runs lint and the full test suite.

ESLint uses the `react-app` config in `package.json`. `eslintrc.js` (airbnb-typescript + prettier) has no leading dot, so it is not loaded.

## Branches

`master` is the default branch and the base for PRs. `main` is a stale leftover; don't branch from it or target it, even if local `origin/HEAD` points there.

## Architecture

- `src/App.tsx` composes the shell: `withScopedCss` (MUI `ScopedCssBaseline`) > `AppContext` (theme provider only) > `ErrorBoundary` > `PageLayout`.
- `src/constants/sections.ts` is the ordered declaration of the page sections (`About`, `Referrals`, `Experience`, `PersonalProjects`, `Contact`). To add or reorder a section, edit that array: displayed numbers (01, 02, ...) come from array position, and each entry sets the anchor `id`, title, `Icon` (shown in the section links) and optional wrapper `className` (the About entry keeps `about-container`). Section titles alternate sides, starting on the left, and the last one is centred; each module's `styles.ts` sets its side (`alignItems`), so adding or reordering a section means checking the ones after it. Section modules receive `id`, `number` and `title` as props and don't hard-code them.
- `src/components/PageLayout` is the page layout, one vertical stack at every width: `components/Header` (banner), then the sections (main), with `components/SectionNav` as a bottom bar linking to every section. The sections area is the scroll container; the window never scrolls, except in print, where everything flows across pages. The header shrinks once the visitor scrolls (the layout passes `compact`). `useSectionScroll` holds the scroll state, moves scroll and focus to a section's title, and keeps a followed link marked until the visitor scrolls. From `md` up, content is centred at 1100px at most through `CONTENT_PADDING_X` (`src/constants/layout.ts`), which the header, sections and bottom bar share.
- `src/modules/*` are the page sections; `src/components/*` are reusable building blocks they use (`SectionTitle`, `ExperienceCard`, `Quotes`, `Pill`, etc.).
- Content is data, not markup: work history is in `src/constants/work-experiences.ts` (typed by `Experience`; a technology new to a `stack` also needs a group in `src/constants/tech-groups.ts`, enforced by a test), referral quotes in `src/constants/quotes.ts` (images in `src/assets/img`), personal projects in `src/constants/personal-projects.ts` (typed by `PersonalProject`, in `src/modules/PersonalProjects/types.ts`; the same `stack` rule applies). The CV PDF is `src/assets/pdf/Maximiliano_Gomez.pdf` (PDF imports are typed by `@types/pdf/index.d.ts`).
- `modules/PersonalProjects` shows a project on its own as a `components/ProjectPoster`, and two or more as a mosaic of `components/ProjectCard`, with no poster. The order of the data is the order of importance: `cardSizes` (`src/utils/personalProjects.ts`, with the section's other helpers) gives each card its size from its position and the number of projects, so that the grid has no gaps. Large cards show the `summary` (about 200 characters) and the others the `tagline` (about 50); `posterFocus` sets which part of the screenshot stays in view when a card crops it. The section takes an optional `projects` list, so tests can use made-up ones; never publish those.
- A project has either two looks (`night` and `day` images on every screen) or one (`image` on every screen), and the types reject a mix. `hasTwoLooks` decides whether the Night/Day switch exists at all.
- Posters and cards open the project's `components/CaseStudy`, a full-screen dialog, through `useCaseStudy` (`src/utils`), which also holds the Night/Day choice they share with it. Inside the case study, Images/Videos swaps each screen's screenshot for its optional `video` (MP4 in `src/assets/video`, typed by `@types/mp4/index.d.ts`), with no video requested before that. Recordings use made-up data only, never a real account. Both switches are an `OptionSwitch`. `useBackToClose` (`src/utils`) makes the browser's Back button close the dialog, without changing the address. Dialogs render outside `ScopedCssBaseline`, so they set their own font and `border-box`.
- Profile facts (name, role title, emails, social/calendar links, career start years) live in `src/constants/profile.ts`; years of experience are derived there (`yearsSince`). `Header`, `Hero`, `About` and `Contact` read from it, so change these facts only in that module. Past job titles in `work-experiences.ts` are history, not profile.
- `src/App.test.tsx` is the page-level test and asserts real content: section titles, order and numbers, role title, email links, years-of-experience copy. Changing sections or profile facts usually means updating it. Component tests sit next to their component.

## Styling conventions

- Each component/module has a `styles.ts` exporting `styles: Record<Key, SxProps<Theme>>`, consumed via `sx={styles.foo}`. Style entries are often functions of `theme`.
- Theme (dark palette, colors, typography overrides for h1–h3/body1) is in `src/utils/theme.ts`; the h1–h3 sizes sit in media queries that beat a plain `fontSize` or `lineHeight` in `sx`, so a heading with its own sizes uses `variant="inherit"` and `component`; use `theme.palette.text.*` etc. rather than hard-coded colors.
- Entrance animations are shared from `src/utils/animations.ts` (`fadeInUp`, spread into a style object); they respect `prefers-reduced-motion`. For scroll-triggered entrances, combine it with `useInView` (`src/utils/useInView.ts`, fires once) and `staggerDelay`, as `ExperienceCard` does. jsdom has no `IntersectionObserver`: `useInView` then starts visible, and tests of observer behaviour must mock it.
- A sequence that plays once (the hero's headline and `LaunchIllustration`) uses `playOnce` and `startAt` from the same file. The element's own styles are the finished state, so reduced motion and print need nothing else. Keep self-starting motion within 5 seconds.

## Agent skills

### Issue tracker

Issues are tracked in GitHub Issues via the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Default five-label vocabulary (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `CONTEXT.md` + `docs/adr/` at the repo root. See `docs/agents/domain.md`.
