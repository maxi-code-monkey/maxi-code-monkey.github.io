import { SxProps, Theme } from '@mui/material';
import type { ButtonSize } from './types';

const base = (theme: Theme) => ({
  textTransform: 'none',
  textAlign: 'center',
  borderRadius: '8px',
  // The default hover colour is the surface colour, too close to the filled button's text.
  '&.MuiButton-contained:hover': { backgroundColor: theme.palette.secondary.light },
  // Set apart from the button, so it also shows against the filled one.
  '&:focus-visible': {
    outline: `2px solid ${theme.palette.text.primary}`,
    outlineOffset: '3px',
  },
} as const);

export const styles: Record<ButtonSize, SxProps<Theme>> = {
  BIG: (theme: Theme) => ({
    ...base(theme),
    padding: '20px',
    fontSize: '1.25rem',
    lineHeight: '1.25rem',
  }),
  MEDIUM: (theme: Theme) => ({
    ...base(theme),
    minHeight: '3rem',
    padding: '0.5rem 1.125rem',
    fontSize: '1.125rem',
    fontWeight: 400,
    letterSpacing: 'normal',
    lineHeight: 1.2,
    whiteSpace: 'nowrap',
  }),
};
