# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Personal portfolio site (single page) built with Create React App + TypeScript, served from GitHub Pages at https://maxi-code-monkey.github.io. UI is MUI v5 with Emotion; there is no router and no backend.

## Commands

Both `package-lock.json` and `yarn.lock` are committed; npm is what the README uses.

- `npm run lint`: `tsc --noEmit` type check, then ESLint over `src`
- `npm run lint:fix` / `npm run format`: ESLint autofix / Prettier write
- `npm test`: Jest via react-scripts (watch mode). There are currently no test files; run a single test with `npm test -- -t "<name>"` or `npm test -- path/to/file`, and add `--watchAll=false` for a one-shot run.

ESLint config lives in `eslintrc.js` (no leading dot, so ESLint may not pick it up automatically; CRA's built-in `react-app` config in `package.json` is what runs during `npm start`/`build`). It extends airbnb-typescript + prettier.

## Architecture

- `src/constants/sections.ts` is the ordered declaration of the right-column sections (`About`, `Referrals`, `Experience`, `Contact`). To add or reorder a section, edit that array only: displayed numbers (01, 02, ...) come from array position, and each entry sets the anchor `id`, title, optional wrapper `className` (the About entry keeps `about-container`) and whether it sits in the scroll-to-top region (`scrollToTop`; those entries must be adjacent). Section modules receive `id`, `number` and `title` as props and don't hard-code them.
- `src/components/TwoColumns` is the page layout: `MainInfo` in the left column, and it iterates the sections declaration in the right column.
- `src/modules/*` are the page sections; `src/components/*` are reusable building blocks they use (`SectionTitle`, `ExperienceCard`, `Quotes`, `Pill`, etc.).
- Content is data, not markup: work history is in `src/constants/work-experiences.ts` (typed by `ExperienceCardProps`), referral quotes in `src/constants/quotes.ts` (images in `src/assets/img`). The CV PDF is `src/assets/pdf/Maximiliano_Gomez.pdf` (PDF imports are typed by `@types/pdf/index.d.ts`).
- Profile facts (name, role title, emails, social/calendar links, career start years) live in `src/constants/profile.ts`; years of experience are derived there (`yearsSince`). `MainInfo`, `Hero`, `About` and `Contact` read from it, so change these facts only in that module. Past job titles in `work-experiences.ts` are history, not profile.
- Scroll-to-top: `components/ScrollToTop` wraps the lower sections; it shows its button while the wrapped content is visible (IntersectionObserver) and scrolls the nearest scrollable ancestor to the top.

## Styling conventions

- Each component/module has a `styles.ts` exporting `styles: Record<Key, SxProps<Theme>>`, consumed via `sx={styles.foo}`. Style entries are often functions of `theme`.
- Theme (dark palette, colors, typography overrides for h1–h3/body1) is in `src/utils/theme.ts`; use `theme.palette.text.*` etc. rather than hard-coded colors.
- Entrance animations are shared from `src/utils/animations.ts` (`fadeInUp`, spread into a style object); they respect `prefers-reduced-motion`.

## Agent skills

### Issue tracker

Issues are tracked in GitHub Issues via the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Default five-label vocabulary (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `CONTEXT.md` + `docs/adr/` at the repo root. See `docs/agents/domain.md`.
