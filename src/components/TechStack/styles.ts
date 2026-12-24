import { SxProps, Theme } from '@mui/material';

type Key = 'stack' | 'label' | 'items';

export const styles: Record<Key, SxProps<Theme>> = {
  stack: { margin: 0, display: 'flex', flexDirection: 'column', gap: '1.25rem' },
  label: (theme: Theme) => ({
    color: theme.palette.text.secondary,
    fontSize: '0.875rem',
    marginBottom: '0.5rem',
  }),
  items: { margin: 0, display: 'flex', flexWrap: 'wrap', gap: '0.5rem' },
};
