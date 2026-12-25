import React from 'react';

import EventDay from '../assets/img/secret-santa/event-day.jpg';
import EventNight from '../assets/img/secret-santa/event-night.jpg';
import InvitationDay from '../assets/img/secret-santa/invitation-day.jpg';
import InvitationNight from '../assets/img/secret-santa/invitation-night.jpg';
import NewEventDay from '../assets/img/secret-santa/new-event-day.jpg';
import NewEventNight from '../assets/img/secret-santa/new-event-night.jpg';
import WishlistDay from '../assets/img/secret-santa/wishlist-day.jpg';
import WishlistNight from '../assets/img/secret-santa/wishlist-night.jpg';
import AcceptInvitation from '../assets/video/secret-santa/accept-invitation.mp4';
import AddWish from '../assets/video/secret-santa/add-wish.mp4';
import CreateEvent from '../assets/video/secret-santa/create-event.mp4';
import RunDraw from '../assets/video/secret-santa/run-draw.mp4';
import SecretSantaDiagram from '../components/SecretSantaDiagram';

/** Which of the project's own looks its screenshots show. */
export type AppTheme = 'night' | 'day';

export const APP_THEME_LABELS: Record<AppTheme, string> = { night: 'Night', day: 'Day' };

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
  Diagram?: React.ComponentType;
}

/** Whether there is a Night or Day choice to offer. */
export const hasTwoLooks = ({ screens }: PersonalProject) =>
  screens.some(({ image }: ProjectScreen) => image === undefined);

/** In order of importance: the first gets the most room in the page. */
export const personalProjects: PersonalProject[] = [
  {
    name: 'Secret Santa',
    year: '2026',
    url: 'https://maxi-secret-santa.vercel.app/',
    tagline: 'Gift exchanges where nobody sees who got whom.',
    summary:
      'A gift exchange app for families and friends: create an event, invite people by email, share wishlists and let the app draw the names. Nobody sees who got whom, not even the organizer.',
    usage: "Built for my family's gift exchange, with 10 to 12 people.",
    stack: ['NextJS', 'ReactJS', 'TypeScript', 'Tailwind', 'Postgres', 'Supabase', 'Drizzle', 'Vitest'],
    decisions: [
      {
        title: 'One way in',
        text: 'The browser never talks to the database. Every read and write goes through one set of services on the server, where the secrecy rules are enforced.',
      },
      {
        title: 'A safe draw',
        text: 'It runs as a single locked transaction, so nobody can join or leave halfway through.',
      },
      {
        title: 'Domain first',
        text: 'A shared glossary names everything in the code, and the rules are covered by tests.',
      },
    ],
    built:
      'I chose the stack, architecture and code structure, and reviewed the work. Claude wrote much of the code with me, following DDD and TDD, and helped prototype and design the screens.',
    screens: [
      {
        label: 'Invitation',
        alt: 'A postcard inviting Juan to Family Christmas',
        night: InvitationNight,
        day: InvitationDay,
        video: {
          src: AcceptInvitation,
          caption: 'Accepting an invitation',
          description:
            'Juan opens the postcard from Maria, presses Accept and lands on the Family Christmas event',
        },
      },
      {
        label: 'New event',
        alt: 'A new event written as a letter, with its date and budget filled in',
        night: NewEventNight,
        day: NewEventDay,
        video: {
          src: CreateEvent,
          caption: 'Creating an event',
          description:
            'Maria fills in the letter with a name, a date, a budget and two guests, then seals it and sees the new event',
        },
      },
      {
        label: 'Event details',
        alt: 'The Family Christmas event, with its letter and everyone invited',
        night: EventNight,
        day: EventDay,
        video: {
          src: RunDraw,
          caption: 'Running the draw',
          description:
            'Maria runs the draw for seven people, confirms it, and reveals that they give to Grandma Rosa',
        },
      },
      {
        label: 'Wishlist',
        alt: 'A wishlist shown as wrapped gifts under a Christmas tree',
        night: WishlistNight,
        day: WishlistDay,
        video: {
          src: AddWish,
          caption: 'Adding a wish',
          description:
            'Maria writes a wish for a pottery class on the tag and wraps it, and a new gift drops under the tree',
        },
      },
    ],
    posterScreen: 3,
    posterFocus: '72% 40%',
    Diagram: SecretSantaDiagram,
  },
];
