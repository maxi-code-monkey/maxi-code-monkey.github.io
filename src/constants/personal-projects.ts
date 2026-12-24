import React from 'react';

import EventDay from '../assets/img/secret-santa/event-day.jpg';
import EventNight from '../assets/img/secret-santa/event-night.jpg';
import InvitationDay from '../assets/img/secret-santa/invitation-day.jpg';
import InvitationNight from '../assets/img/secret-santa/invitation-night.jpg';
import NewEventDay from '../assets/img/secret-santa/new-event-day.jpg';
import NewEventNight from '../assets/img/secret-santa/new-event-night.jpg';
import WishlistDay from '../assets/img/secret-santa/wishlist-day.jpg';
import WishlistNight from '../assets/img/secret-santa/wishlist-night.jpg';
import SecretSantaDiagram from '../components/SecretSantaDiagram';

/** Which of the project's own looks its screenshots show. */
export type AppTheme = 'night' | 'day';

export const APP_THEME_LABELS: Record<AppTheme, string> = { night: 'Night', day: 'Day' };

export interface ProjectScreen {
  label: string;
  /** Describes the screen, without naming the theme. */
  alt: string;
  /** Images are 1280 × 800 or larger, in that ratio. */
  night: string;
  day: string;
}

export interface PersonalProject {
  name: string;
  year: string;
  url: string;
  /** Adds a "Source" link to the case study. */
  sourceUrl?: string;
  /** Shown in the poster and in the case study. */
  summary: string;
  /** Who uses it. Only in the case study. */
  usage?: string;
  stack: string[];
  decisions: { title: string; text: string }[];
  built: string;
  screens: ProjectScreen[];
  /** Index in `screens` of the one the poster shows. */
  posterScreen: number;
  Diagram?: React.ComponentType;
}

export const personalProjects: PersonalProject[] = [
  {
    name: 'Secret Santa',
    year: '2026',
    url: 'https://maxi-secret-santa.vercel.app/',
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
      },
      {
        label: 'New event',
        alt: 'A new event written as a letter, with its date and budget filled in',
        night: NewEventNight,
        day: NewEventDay,
      },
      {
        label: 'Event details',
        alt: 'The Family Christmas event, with its letter and everyone invited',
        night: EventNight,
        day: EventDay,
      },
      {
        label: 'Wishlist',
        alt: 'A wishlist shown as wrapped gifts under a Christmas tree',
        night: WishlistNight,
        day: WishlistDay,
      },
    ],
    posterScreen: 3,
    Diagram: SecretSantaDiagram,
  },
];
