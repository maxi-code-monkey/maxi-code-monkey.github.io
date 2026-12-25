import { SxProps, Theme } from '@mui/material';

import { FONT_TEXT } from '../../constants/fonts';

type Key =
  | 'container'
  | 'tabs'
  | 'tab'
  | 'avatar'
  | 'lead'
  | 'paragraph'
  | 'footer'
  | 'nameLink'
  | 'name'
  | 'position';

const quoteMark = (theme: Theme) => ({
  display: 'inline-block',
  width: '1.5rem',
  height: '1rem',
  verticalAlign: 'top',
  color: theme.palette.text.disabled,
  fontSize: '3rem',
  lineHeight: 1,
});

export const styles: Record<Key, SxProps<Theme>> = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2rem',
    width: '100%',
  },
  tabs: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '1rem',
  },
  tab: (theme) => ({
    cursor: 'pointer',
    borderRadius: '50%',
    padding: '3px',
    border: `2px solid transparent`,
    opacity: 0.5,
    transition: 'opacity 0.2s',
    '&:hover, &:focus-visible': { opacity: 1 },
    '&[aria-selected="true"]': {
      opacity: 1,
      borderColor: theme.palette.text.disabled,
    },
  }),
  avatar: { width: 64, height: 64 },
  lead: (theme) => ({
    color: theme.palette.text.primary,
    fontStyle: 'italic',
    fontWeight: 400,
    lineHeight: 1.35,
    maxWidth: { md: '55ch' },
    '&::before': { content: '"“"', ...quoteMark(theme) },
    '&::after': { content: '"”"', marginLeft: '0.5rem', ...quoteMark(theme) },
  }),
  paragraph: (theme) => ({ color: theme.palette.text.secondary, maxWidth: { md: '65ch' } }),
  footer: {
    display: 'flex',
    flexDirection: { xs: 'column', sm: 'row' },
    alignItems: { xs: 'flex-start', sm: 'center' },
    gap: { xs: '0.25rem', sm: '0.75rem' },
  },
  nameLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.4rem',
  },
  name: (theme) => ({
    fontFamily: FONT_TEXT,
    color: theme.palette.text.disabled,
    fontSize: '1.2rem',
  }),
  position: (theme) => ({ color: theme.palette.text.secondary }),
};
