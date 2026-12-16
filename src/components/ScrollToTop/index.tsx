import React, { useRef, useState, useEffect } from 'react';
import { Fade, Box, Fab } from '@mui/material';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';

import { styles } from './styles';

const isScrollable = (el: HTMLElement) => {
  const { overflowY } = window.getComputedStyle(el);
  return overflowY === 'auto' || overflowY === 'scroll';
};

const findScrollParent = (el: HTMLElement | null): HTMLElement | null => {
  let node = el?.parentElement ?? null;
  while (node && !isScrollable(node)) node = node.parentElement;
  return node;
};

interface Props {
  children: React.ReactNode;
}

/**
 * Shows a "scroll to top" button while `children` are on screen.
 * Clicking it scrolls the nearest scrollable ancestor (or the window) to the top.
 */
const ScrollToTop = ({ children }: Props) => {
  const regionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const region = regionRef.current;
    if (!region || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(([entry]) =>
      setIsVisible(entry.isIntersecting)
    );
    observer.observe(region);
    return () => observer.disconnect();
  }, []);

  const handleClick = () => {
    const scrollParent = findScrollParent(regionRef.current);
    (scrollParent ?? window).scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <Box component="div" ref={regionRef}>
        {children}
      </Box>
      <Fade in={isVisible}>
        <Box onClick={handleClick} role="presentation" sx={styles.container}>
          <Fab sx={styles.fab} size="large" aria-label="scroll to top">
            Scroll To Top <KeyboardArrowUpIcon sx={styles.icon} />
          </Fab>
        </Box>
      </Fade>
    </>
  );
};

export default ScrollToTop;
