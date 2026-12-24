import { SxProps, Theme } from '@mui/material';

type Key = 'link' | 'icon';

export const styles: Record<Key, SxProps<Theme>> = {
  link: (theme: Theme) => ({
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.25rem',
    // Easier to tap, without taking more room in the layout.
    paddingBlock: '0.625rem',
    marginBlock: '-0.625rem',
    color: theme.palette.text.disabled,
    textUnderlineOffset: '4px',
  }),
  icon: { fontSize: '1.125rem' },
};
