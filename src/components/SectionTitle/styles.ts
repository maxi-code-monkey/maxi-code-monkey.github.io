import { SxProps, Theme } from '@mui/material';

import { FONT_MONO } from '../../constants/fonts';
import { commit } from '../../utils/commitHistory';

type Key = 'container' | 'number' | 'name' | 'head';

const label = {
  flexShrink: 0,
  padding: '0.25rem 0.5rem',
  border: '1px solid currentColor',
  borderRadius: '6px',
  fontFamily: FONT_MONO,
  fontSize: '0.9375rem',
  lineHeight: 1.5,
};

export const styles: Record<Key, SxProps<Theme>> = {
  container: (theme: Theme) => ({
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    margin: '10px 0 40px',
    '&::before': commit('1.375rem', theme.palette.text.disabled),
  }),
  number: (theme: Theme) => ({ ...label, color: theme.palette.text.disabled }),
  name: (theme: Theme) => ({
    fontWeight: 800,
    letterSpacing: '-0.03em',
    color: theme.palette.text.primary,
    '&:focus-visible': {
      outline: `2px solid ${theme.palette.text.disabled}`,
      outlineOffset: 0,
    },
  }),
  head: (theme: Theme) => ({
    ...label,
    borderColor: theme.palette.success.main,
    backgroundColor: theme.palette.success.main,
    color: theme.palette.background.default,
    // Browsers leave the background out, unless the visitor asks for it.
    '@media print': { color: theme.palette.success.main, backgroundColor: 'transparent' },
  }),
};
