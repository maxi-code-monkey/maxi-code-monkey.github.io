import { SxProps, Theme } from '@mui/material';

const LINES = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" preserveAspectRatio="xMaxYMid slice"><g fill="none" stroke="#00629b" stroke-width="1.2" opacity=".28"><path d="M1290 215L1440 120M1290 215L1440 190M1290 215L1440 270M1290 215L1370 480M1290 215L1130 0M1370 480L1440 430M1370 480L1440 560M1370 480L1250 660M1250 660L1440 700M1250 660L1290 900M1250 660L1120 900M1250 660L1440 860"/></g><g fill="#00629b" opacity=".45"><circle cx="1290" cy="215" r="4"/><circle cx="1370" cy="480" r="4"/><circle cx="1250" cy="660" r="4"/></g></svg>`;

type Key = 'twoColumnsContainer' | 'leftColumn' | 'rightColumn'; 

export const styles: Record<Key, SxProps<Theme>> = {
  twoColumnsContainer: (theme) => ({
    backgroundColor: theme.palette.background.default,
    backgroundPosition: theme.palette.mode === 'light' ? 'right' : undefined,
    backgroundImage: theme.palette.mode === 'light' ? `url("data:image/svg+xml,${encodeURIComponent(LINES)}")` : `url("https://img.freepik.com/premium-vector/blue-polygon-dark-background-square-social-template-vector_53876-170115.jpg?semt=ais_hybrid&w=740")`,
    // https://img.freepik.com/free-vector/futuristic-background-with-lines_23-2148487905.jpg?semt=ais_hybrid&w=740
    backgroundSize: 'cover',
    height: '100vh',
    display: 'flex',
    flexDirection: { xs: 'column', md: 'row' },
    overflow: 'hidden',
    paddingBottom: '2rem',
  }),
  leftColumn: (theme) => ({
    width: { xs: '100%', md: '30%' },
    padding: '2rem 1.5rem',
    [theme.breakpoints.down('md')]: {
      paddingBottom: '0'
    }
  }),
  rightColumn: (theme: Theme) => ({
    width: { xs: '100%', md: '70%' },
    padding: { xs: '1rem', md: '2rem 5rem', lg: '2rem 6rem' },
    height: '100%',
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