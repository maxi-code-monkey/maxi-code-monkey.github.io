import { SxProps, Theme } from '@mui/material';

import { FONT_DISPLAY } from '../../constants/fonts';

type Key = 'poster' | 'screenshot' | 'nameRow' | 'name' | 'themeSwitch' | 'summary' | 'actions';

export const styles: Record<Key, SxProps<Theme>> = {
  // Below `md`, one column in document order. From `md` up, the text sits beside the
  // screenshot, between two flexible rows that centre it, and the switch goes under it.
  poster: {
    display: { md: 'grid' },
    gridTemplateColumns: 'minmax(0, 3fr) minmax(0, 2fr)',
    gridTemplateRows: '1fr auto auto auto 1fr auto',
    columnGap: '3rem',
  },
  screenshot: { gridColumn: 1, gridRow: '1 / 6', alignSelf: 'center' },
  nameRow: {
    // Its two children are placed on the poster's own grid from `md` up.
    display: { xs: 'flex', md: 'contents' },
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '1rem',
    marginBlock: '1.5rem 1rem',
  },
  name: (theme: Theme) => ({
    gridColumn: 2,
    gridRow: 2,
    marginBottom: { md: '1rem' },
    fontSize: { xs: '2.5rem', md: 'clamp(2rem, 3.6vw, 2.75rem)' },
    fontFamily: FONT_DISPLAY,
    fontWeight: 800,
    lineHeight: 1,
    letterSpacing: '-0.03em',
    color: theme.palette.text.disabled,
  }),
  themeSwitch: { gridColumn: 1, gridRow: 6, justifySelf: 'end', marginTop: { md: '1rem' } },
  summary: (theme: Theme) => ({
    gridColumn: 2,
    gridRow: 3,
    maxWidth: '65ch',
    fontSize: '1.0625rem',
    lineHeight: 1.6,
    color: theme.palette.text.primary,
  }),
  actions: {
    gridColumn: 2,
    gridRow: 4,
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: '1rem 1.5rem',
    marginTop: '1.5rem',
  },
};
