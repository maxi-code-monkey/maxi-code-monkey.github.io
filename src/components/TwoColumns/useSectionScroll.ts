import { useCallback, useLayoutEffect, useRef, useState } from 'react';

import type { SectionDeclaration } from '../../constants/sections';

// The gap between the two keeps the header from flickering when scrolling stops near the top.
const COMPACT_ABOVE = 16;
const FULL_AT = 4;

/** Space left above a section's title after following its link. */
const TITLE_OFFSET = 24;

const titleOf = (scroller: HTMLElement, id: string) =>
  scroller.querySelector<HTMLElement>(`[id="${id}"] .section-title`);

/**
 * Tracks the scroll container: whether the header should be compact and which section
 * is being read. Also scrolls to a section and moves focus to its title.
 */
export const useSectionScroll = (sections: SectionDeclaration[]) => {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [compact, setCompact] = useState(false);
  const [currentId, setCurrentId] = useState(sections[0]?.id);

  useLayoutEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return undefined;

    const update = () => {
      const { scrollTop, scrollHeight, clientHeight } = scroller;
      setCompact((was) => scrollTop > (was ? FULL_AT : COMPACT_ABOVE));

      const range = scrollHeight - clientHeight;
      const atEnd = range > 0 && scrollTop >= range - 2;
      const readingLine = scroller.getBoundingClientRect().top + clientHeight / 3;
      const reached = sections.filter(({ id }, index) => {
        if (index === 0 || atEnd) return true;
        const title = titleOf(scroller, id);
        return title !== null && title.getBoundingClientRect().top <= readingLine;
      });
      setCurrentId(reached[reached.length - 1]?.id);
    };

    update();
    scroller.addEventListener('scroll', update, { passive: true });
    // Opening a role or resizing the window moves the sections without a scroll event.
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(update);
    [scroller, ...Array.from(scroller.children)].forEach((el) => observer?.observe(el));
    return () => {
      scroller.removeEventListener('scroll', update);
      observer?.disconnect();
    };
  }, [sections]);

  const goTo = useCallback(
    (id: string) => {
      const scroller = scrollerRef.current;
      const title = scroller && titleOf(scroller, id);
      if (!scroller || !title) return;

      const titleTop =
        title.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop;
      const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      scroller.scrollTo({
        // All the way up for the first section, so that the full header comes back.
        top: id === sections[0].id ? 0 : titleTop - TITLE_OFFSET,
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
      title.focus({ preventScroll: true });
    },
    [sections]
  );

  return { scrollerRef, compact, currentId, goTo };
};
