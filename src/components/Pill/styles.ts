import { alpha, SxProps, Theme } from '@mui/material';

import { FONT_MONO } from '../../constants/fonts';
import { decorativeText } from '../../utils/commitHistory';

type Key = 'pill' | 'label';

export const styles: Record<Key, SxProps<Theme>> = {
  pill: (theme: Theme) => ({
    borderRadius: '0.375rem',
    padding: '0.375rem 0.625rem',
    backgroundColor: alpha(theme.palette.success.main, 0.14),
  }),
  label: (theme: Theme) => ({
    color: theme.palette.text.primary,
    fontFamily: FONT_MONO,
    fontSize: '0.9375rem',
    lineHeight: 1.2,
    '&::before': { content: decorativeText('+ '), color: theme.palette.success.main },
  }),
};
