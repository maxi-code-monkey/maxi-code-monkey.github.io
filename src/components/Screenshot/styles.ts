import { alpha, SxProps, Theme } from '@mui/material';

type Key = 'frame';

export const styles: Record<Key, SxProps<Theme>> = {
  /** Screenshots and videos share it, so that one can take the other's place. */
  frame: (theme: Theme) => ({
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
  }),
};
