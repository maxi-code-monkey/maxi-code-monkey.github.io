import { SxProps, Theme } from '@mui/material';

type Key = 'twoColumnsContainer' | 'leftColumn' | 'rightColumn'; 

export const styles: Record<Key, SxProps<Theme>> = {
  twoColumnsContainer: () => ({
    backgroundImage: `url("https://img.freepik.com/premium-vector/blue-polygon-dark-background-square-social-template-vector_53876-170115.jpg?semt=ais_hybrid&w=740")`,
    // https://img.freepik.com/free-vector/futuristic-background-with-lines_23-2148487905.jpg?semt=ais_hybrid&w=740
    backgroundSize: 'cover',
    height: '100vh',
    // A phone browser's toolbar covers the bottom of 100vh, where the section links are.
    '@supports (height: 100dvh)': { height: '100dvh' },
    display: 'flex',
    flexDirection: { xs: 'column', md: 'row' },
    overflow: 'hidden',
    paddingBottom: { xs: 0, md: '2rem' },
  }),
  leftColumn: (theme) => ({
    width: { xs: '100%', md: '30%' },
    padding: '2rem 1.5rem',
    // Stacked, this is the header: it sets its own padding, which changes with its size.
    [theme.breakpoints.down('md')]: {
      flexShrink: 0,
      padding: 0,
    }
  }),
  rightColumn: (theme: Theme) => ({
    width: { xs: '100%', md: '70%' },
    padding: { xs: '1rem', md: '2rem 5rem', lg: '2rem 6rem' },
    height: '100%',
    // Stacked, takes the height the header and the section links leave.
    [theme.breakpoints.down('md')]: { flex: '1 1 0', minHeight: 0 },
    overflowX: 'hidden',
    overflowY: 'auto',
    // Experience cards keep themselves in view when opened; browser scroll anchoring would fight that.
    overflowAnchor: 'none',
    [theme.breakpoints.up('md')]: {
      '.about-container': {
        marginBottom: '4.5rem'
      }
    }
  }),
};