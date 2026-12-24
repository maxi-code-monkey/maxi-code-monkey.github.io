import { alpha, SxProps, Theme } from '@mui/material';

type Key = 'diagram' | 'wide' | 'tall';

export const styles: Record<Key, SxProps<Theme>> = {
  diagram: (theme: Theme) => ({
    '& svg': { display: 'block', width: '100%' },
    '& .arrow': { fill: 'none', stroke: theme.palette.text.secondary, strokeWidth: 1.5 },
    '& .arrowhead': { fill: theme.palette.text.secondary },
    '& rect': {
      fill: theme.palette.background.default,
      stroke: alpha(theme.palette.text.secondary, 0.6),
    },
    '& .main rect': { stroke: theme.palette.text.disabled, strokeWidth: 1.5 },
    '& text': { fill: theme.palette.text.primary, fontSize: '14px', textAnchor: 'middle' },
    '& .detail': { fill: theme.palette.text.secondary, fontSize: '12px' },
  }),
  wide: { display: { xs: 'none', sm: 'block' }, maxWidth: '680px', marginInline: 'auto' },
  tall: { display: { sm: 'none' }, maxWidth: '330px', marginInline: 'auto' },
};
