import { SxProps, Theme } from '@mui/material';

import { fadeInUp } from '../../utils/animations';

type Key = 'sectionContainer' | 'name' | 'workTitle' | 'description' | 'avatarContainer' | 'avatar' | 'link' | 'linksContainer' | 'contentContainer' | 'textContainer';

// Below `md` this is the page header. It has a full and a compact size, which differ only in
// styles: the layout adds the `compact` class to the container once the visitor scrolls.
// Doubled `&`: the theme's own h2 and h3 sizes sit in media queries, which a single class doesn't beat.
const OVER_THEME = '&&';
const COMPACT = '.compact &&';

const resize = (theme: Theme, properties: string[]) => ({
  transition: theme.transitions.create(properties, { duration: theme.transitions.duration.short }),
  '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
});

// Hidden visually, still in the accessibility tree.
const collapsed = { maxHeight: '1px', paddingTop: 0, opacity: 0 };

const LINK_COUNT = 4;
const LINK_SIZE = '2rem';
const COMPACT_LINK_GAP = '0.375rem';

export const styles: Record<Key, SxProps<Theme>> = {
  sectionContainer: (theme: Theme) => ({
    ...fadeInUp,
    textAlign: 'left',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'center',
    height: '100%',
    [theme.breakpoints.down('md')]: {
      position: 'relative',
      display: 'grid',
      height: 'auto',
      borderBottom: `1px solid ${theme.palette.secondary.dark}`,
      ...resize(theme, ['padding']),
    },
    [theme.breakpoints.down('sm')]: {
      gridTemplateColumns: 'auto 1fr',
      gridTemplateAreas: '"avatar name" "avatar title" "tagline tagline"',
      // The links are placed over the bottom padding, so they can slide up beside the name.
      padding: `1.5rem 1rem calc(${LINK_SIZE} + 2rem)`,
      '&.compact': { padding: '0.625rem 1rem' },
    },
    [theme.breakpoints.between('sm', 'md')]: {
      gridTemplateColumns: 'auto 1fr auto',
      gridTemplateAreas: '"avatar name links" "avatar title links" "avatar tagline links"',
      padding: '1.5rem 1rem 1rem',
      '&.compact': { padding: '0.625rem 1rem' },
    },
  }),
  avatarContainer: (theme: Theme) => ({
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    [theme.breakpoints.down('md')]: { gridArea: 'avatar' },
  }),
  avatar: (theme: Theme) => ({
    [theme.breakpoints.up('md')]: {
      minWidth: '150px',
      minHeight: '150px',
      margin: '20px 80px 40px',
    },
    [theme.breakpoints.down('md')]: {
      marginRight: '1rem',
      ...resize(theme, ['width', 'height', 'margin', 'opacity']),
    },
    [theme.breakpoints.down('sm')]: {
      width: '4rem',
      height: '4rem',
      [COMPACT]: { width: 0, height: 0, marginRight: 0, opacity: 0 },
    },
    [theme.breakpoints.between('sm', 'md')]: {
      width: '6.5rem',
      height: '6.5rem',
      [COMPACT]: { width: '2.5rem', height: '2.5rem', marginRight: '0.75rem' },
    },
  }),
  name: (theme: Theme) => ({
    padding: '0.5rem 0',
    textAlign: 'left',
    [OVER_THEME]: { fontSize: '3rem' },
    fontWeight: 'bold',
    color: theme.palette.text.disabled,
    [theme.breakpoints.down('md')]: {
      gridArea: 'name',
      alignSelf: 'end',
      padding: 0,
      [OVER_THEME]: { fontSize: 'clamp(2rem, 9vw, 2.5rem)', lineHeight: 1.15 },
      whiteSpace: 'nowrap',
      ...resize(theme, ['font-size', 'line-height']),
      [COMPACT]: { fontSize: '1.25rem' },
    },
    [theme.breakpoints.down('sm')]: {
      // As tall as the links beside it.
      [COMPACT]: { lineHeight: 1.5 },
    },
  }),
  description: (theme: Theme) => ({
    padding: '0.5rem 0',
    textAlign: 'left',
    color: theme.palette.text.secondary,
    [theme.breakpoints.down('md')]: {
      gridArea: 'tagline',
      maxHeight: '6rem',
      overflow: 'hidden',
      padding: '0.5rem 0 0',
      fontSize: '1rem',
      lineHeight: 1.4,
      ...resize(theme, ['max-height', 'padding', 'opacity']),
      [COMPACT]: collapsed,
    },
  }),
  workTitle: (theme: Theme) => ({
    padding: '0.5rem 0',
    [OVER_THEME]: { fontSize: '1.5rem' },
    textAlign: 'left',
    color: theme.palette.text.primary,
    [theme.breakpoints.down('md')]: {
      gridArea: 'title',
      maxHeight: '2rem',
      overflow: 'hidden',
      padding: 0,
      [OVER_THEME]: { fontSize: 'clamp(1.0625rem, 5vw, 1.25rem)', lineHeight: 1.3 },
      whiteSpace: 'nowrap',
      ...resize(theme, ['font-size', 'max-height', 'opacity']),
    },
    [theme.breakpoints.down('sm')]: { [COMPACT]: collapsed },
    [theme.breakpoints.between('sm', 'md')]: { [COMPACT]: { fontSize: '0.9375rem' } },
  }),
  linksContainer: (theme: Theme) => ({
    display: 'flex',
    gap: '1rem',
    marginTop: 'auto',
    [theme.breakpoints.down('md')]: {
      marginTop: 0,
      ...resize(theme, ['gap', 'left', 'bottom']),
      [COMPACT]: { gap: COMPACT_LINK_GAP },
    },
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
    [theme.breakpoints.between('sm', 'md')]: { gridArea: 'links', alignSelf: 'center' },
  }),
  contentContainer: (theme: Theme) => ({
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    // Stacked, the texts and the links are placed on the header's own grid.
    [theme.breakpoints.down('md')]: { display: 'contents' },
  }),
  textContainer: (theme: Theme) => ({
    [theme.breakpoints.down('md')]: { display: 'contents' },
  }),
  link: (theme: Theme) => ({
    height: LINK_SIZE,
    width: LINK_SIZE,
    padding: '0px',
    margin: '22px 0',
    'a svg': {
      fill: theme.palette.text.secondary,
      '&:hover': {
        fill: theme.palette.text.disabled,
      }
    },
    [theme.breakpoints.down('md')]: {
      margin: 0,
      a: { display: 'block', height: '100%' },
      'a svg': { display: 'block' },
    },
  }),
};
