import { SxProps, Theme } from '@mui/material';

import { CONTENT_PADDING_X } from '../../constants/layout';

type Key = 'pageLayout' | 'header' | 'sections' | 'sectionsContent';

export const styles: Record<Key, SxProps<Theme>> = {
  pageLayout: () => ({
    backgroundImage: `url("https://img.freepik.com/premium-vector/blue-polygon-dark-background-square-social-template-vector_53876-170115.jpg?semt=ais_hybrid&w=740")`,
    // https://img.freepik.com/free-vector/futuristic-background-with-lines_23-2148487905.jpg?semt=ais_hybrid&w=740
    backgroundSize: 'cover',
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
  sectionsContent: {
    padding: { xs: '1rem', md: `2rem ${CONTENT_PADDING_X}` },
    '.about-container': { marginBottom: { md: '4.5rem' } },
  },
};
