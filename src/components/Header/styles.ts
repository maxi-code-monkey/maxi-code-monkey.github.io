import { SxProps, Theme } from '@mui/material';

import { CONTENT_PADDING_X } from '../../constants/layout';
import { REDUCED_MOTION } from '../../constants/media-queries';
import { fadeInUp } from '../../utils/animations';

type Key = 'sectionContainer' | 'name' | 'workTitle' | 'avatarContainer' | 'avatar' | 'link' | 'linksContainer';

// The page header. It has a full and a compact size, which differ only in styles: the layout
// adds the `compact` class to the container once the visitor scrolls.
// Doubled `&`: the theme's own h2 and h3 sizes sit in media queries, which a single class doesn't beat.
const OVER_THEME = '&&';
const COMPACT = '.compact &&';

const resize = (theme: Theme, properties: string[]) => ({
  transition: theme.transitions.create(properties, { duration: theme.transitions.duration.short }),
  [REDUCED_MOTION]: { transition: 'none' },
});

// Hidden visually, still in the accessibility tree.
const collapsed = { maxHeight: '1px', paddingTop: 0, opacity: 0 };

// The four links and the theme switch.
const LINK_COUNT = 5;
const LINK_SIZE = '2rem';
// Closer together on the narrowest phones, to fit beside the name.
const COMPACT_LINK_GAP = 'clamp(0.125rem, 4vw - 0.6875rem, 0.375rem)';

export const styles: Record<Key, SxProps<Theme>> = {
  sectionContainer: (theme: Theme) => ({
    ...fadeInUp,
    ...resize(theme, ['padding-top', 'padding-bottom']),
    // Both of the above set this query, and the last one would win.
    [REDUCED_MOTION]: { animation: 'none', transition: 'none' },
    position: 'relative',
    display: 'grid',
    alignItems: 'center',
    textAlign: 'left',
    paddingInline: { xs: '1rem', md: CONTENT_PADDING_X },
    [theme.breakpoints.down('sm')]: {
      gridTemplateColumns: 'auto 1fr',
      gridTemplateAreas: '"avatar name" "avatar title"',
      // The links are placed over the bottom padding, so they can slide up beside the name.
      paddingBlock: `1.5rem calc(${LINK_SIZE} + 2rem)`,
    },
    [theme.breakpoints.up('sm')]: {
      gridTemplateColumns: 'auto 1fr auto',
      gridTemplateAreas: '"avatar name links" "avatar title links"',
      paddingBlock: '1.5rem 1rem',
    },
    '&.compact': { paddingBlock: '0.625rem' },
  }),
  avatarContainer: {
    gridArea: 'avatar',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatar: (theme: Theme) => ({
    marginRight: '1rem',
    ...resize(theme, ['width', 'height', 'margin', 'opacity']),
    [theme.breakpoints.down('sm')]: {
      width: '4rem',
      height: '4rem',
      [COMPACT]: { width: 0, height: 0, marginRight: 0, opacity: 0 },
    },
    [theme.breakpoints.up('sm')]: {
      width: '6.5rem',
      height: '6.5rem',
      [COMPACT]: { width: '2.5rem', height: '2.5rem', marginRight: '0.75rem' },
    },
  }),
  name: (theme: Theme) => ({
    gridArea: 'name',
    alignSelf: 'end',
    [OVER_THEME]: { fontSize: 'clamp(2rem, 9vw, 2.5rem)', lineHeight: 1.15 },
    fontWeight: 'bold',
    whiteSpace: 'nowrap',
    color: theme.palette.text.disabled,
    ...resize(theme, ['font-size', 'line-height']),
    [COMPACT]: { fontSize: 'clamp(1.125rem, 5.6vw, 1.25rem)' },
    // Leaves room for the links, on the same row from here up.
    [theme.breakpoints.between('sm', 'md')]: {
      [OVER_THEME]: { fontSize: 'clamp(2rem, 5.6vw, 2.5rem)' },
    },
    [theme.breakpoints.down('sm')]: {
      // As tall as the links beside it.
      [COMPACT]: { lineHeight: 1.5 },
    },
  }),
  workTitle: (theme: Theme) => ({
    gridArea: 'title',
    maxHeight: '2rem',
    overflow: 'hidden',
    padding: 0,
    [OVER_THEME]: { fontSize: 'clamp(1.0625rem, 5vw, 1.25rem)', lineHeight: 1.3 },
    whiteSpace: 'nowrap',
    color: theme.palette.text.primary,
    ...resize(theme, ['font-size', 'max-height', 'opacity']),
    [theme.breakpoints.down('sm')]: { [COMPACT]: collapsed },
    [theme.breakpoints.up('sm')]: { [COMPACT]: { fontSize: '0.9375rem' } },
  }),
  linksContainer: (theme: Theme) => ({
    display: 'flex',
    // From `sm` to `md`, the name and the links share a row with little room to spare.
    gap: { xs: '1rem', sm: '0.5rem', md: '1rem' },
    ...resize(theme, ['gap', 'left', 'bottom']),
    [COMPACT]: { gap: COMPACT_LINK_GAP },
    [theme.breakpoints.down('sm')]: {
      position: 'absolute',
      left: '1rem',
      bottom: '1rem',
      [COMPACT]: {
        // Flush right: the width of the links and their gaps, taken from the right edge.
        left: `calc(100% - 1rem - (${LINK_COUNT} * ${LINK_SIZE} + ${LINK_COUNT - 1} * ${COMPACT_LINK_GAP}))`,
        bottom: '0.625rem',
      },
    },
    [theme.breakpoints.up('sm')]: { gridArea: 'links', alignSelf: 'center' },
  }),
  link: (theme: Theme) => ({
    height: LINK_SIZE,
    width: LINK_SIZE,
    a: { display: 'block', height: '100%' },
    'a svg': {
      display: 'block',
      fill: theme.palette.text.secondary,
      '&:hover': {
        fill: theme.palette.text.disabled,
      }
    },
  }),
};
