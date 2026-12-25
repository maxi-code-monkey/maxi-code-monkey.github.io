import { alpha, Theme } from '@mui/material';

/** The look of a project's screen. Screenshots and videos share it, so one can take the other's place. */
export const screenFrame = (theme: Theme) => ({
  display: 'block',
  width: '100%',
  aspectRatio: '1280 / 800',
  objectFit: 'cover',
  objectPosition: 'top',
  borderRadius: '0.75rem',
  border: `1px solid ${alpha(theme.palette.text.secondary, 0.35)}`,
  backgroundColor: theme.palette.secondary.dark,
  // The alternative text, while there is no image.
  color: theme.palette.text.primary,
});
