import { SxProps, Theme } from '@mui/material';

import { BRANCH_OUTSIDE, BRANCH_X, CONTENT_PADDING_X } from '../../constants/layout';

type Key = 'pageLayout' | 'header' | 'sections' | 'sectionsContent';

export const styles: Record<Key, SxProps<Theme>> = {
  pageLayout: (theme: Theme) => ({
    backgroundColor: theme.palette.background.default,
    height: '100vh',
    // A phone browser's toolbar covers the bottom of 100vh, where the section links are.
    '@supports (height: 100dvh)': { height: '100dvh' },
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    // On paper nothing scrolls: let every section flow across pages.
    '@media print': { display: 'block', height: 'auto', overflow: 'visible' },
  }),
  header: (theme: Theme) => ({
    flexShrink: 0,
    borderBottom: `1px solid ${theme.palette.secondary.dark}`,
    // Reserves the width of the sections' scrollbar, so that both line up.
    overflow: 'hidden',
    scrollbarGutter: 'stable',
  }),
  sections: {
    // Takes the height the header and the section links leave.
    flex: '1 1 0',
    minHeight: 0,
    overflowX: 'hidden',
    overflowY: 'auto',
    scrollbarGutter: 'stable',
    // Experience cards keep themselves in view when opened; browser scroll anchoring would fight that.
    overflowAnchor: 'none',
    '@media print': { overflow: 'visible' },
  },
  sectionsContent: (theme: Theme) => ({
    // The commits on the branch line are placed from here.
    position: 'relative',
    padding: { xs: '1rem', md: `2rem ${CONTENT_PADDING_X}` },
    '--branch-x': '1.125rem',
    '&&': { paddingLeft: '2.5rem' },
    [BRANCH_OUTSIDE]: {
      '--branch-x': `calc(${CONTENT_PADDING_X} - 2.25rem)`,
      '&&': { paddingLeft: CONTENT_PADDING_X },
    },
    // The branch line.
    '&::before': {
      content: '""',
      position: 'absolute',
      insetBlock: 0,
      left: `calc(${BRANCH_X} - 1.5px)`,
      width: '3px',
      backgroundColor: theme.palette.text.disabled,
      '@media print': { display: 'none' },
    },
    '.about-container': { marginBottom: { md: '4.5rem' } },
  }),
};
