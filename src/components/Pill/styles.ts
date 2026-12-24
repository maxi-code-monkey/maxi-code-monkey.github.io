import { alpha, SxProps, Theme } from '@mui/material';

type Key = 'pill' | 'label';

export const styles: Record<Key, SxProps<Theme>> = {
  pill: (theme: Theme) => ({
    borderRadius: '0.375rem',
    padding: '0.375rem 0.625rem',
    backgroundColor: alpha(theme.palette.text.disabled, 0.14),
  }),
  label: (theme: Theme) => ({
    color: theme.palette.text.primary,
    fontSize: '0.9375rem',
    lineHeight: 1.2,
  }),
};
