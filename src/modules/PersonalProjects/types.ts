import type { ComponentType } from 'react';

/** Which of the project's own looks its screenshots show. */
export type AppTheme = 'night' | 'day';

/** A short recording without sound. */
export interface ScreenRecording {
  /** MP4 (H.264), 1280 × 800. Its first frame is what shows before it plays. */
  src: string;
  caption: string;
  /** What happens in it, for people who can't see it. */
  description: string;
}

interface ScreenFacts {
  label: string;
  /** Describes the screen, without naming the theme. */
  alt: string;
  /** Takes the screen's place when the visitor chooses videos. */
  video?: ScreenRecording;
}

// Images are 1280 × 800 or larger, in that ratio.

/** A screen of an app that has a dark and a light theme. */
export interface TwoLookScreen extends ScreenFacts {
  night: string;
  day: string;
  image?: never;
}

/** A screen of an app that always looks the same. */
export interface OneLookScreen extends ScreenFacts {
  image: string;
  night?: never;
  day?: never;
}

export type ProjectScreen = TwoLookScreen | OneLookScreen;

export interface PersonalProject {
  name: string;
  year: string;
  url: string;
  /** Adds a "Source" link to the case study. */
  sourceUrl?: string;
  /** One line of about 50 characters, for the smaller cards. */
  tagline: string;
  /** About 200 characters. Shown in the poster, in large cards and in the case study. */
  summary: string;
  /** Who uses it. Only in the case study. */
  usage?: string;
  stack: string[];
  decisions: { title: string; text: string }[];
  built: string;
  /** All with a Night and a Day image, or all with a single one. */
  screens: TwoLookScreen[] | OneLookScreen[];
  /** Index in `screens` of the one the poster or the card shows. */
  posterScreen: number;
  /** The part of that screen to keep in view when a card crops it, as a CSS `object-position`. */
  posterFocus?: string;
  Diagram?: ComponentType;
}
