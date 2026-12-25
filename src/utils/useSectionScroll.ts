import { useCallback, useLayoutEffect, useRef, useState } from 'react';

import { PREFERS_REDUCED_MOTION } from '../constants/media-queries';
import type { SectionDeclaration } from '../constants/sections';

// The gap between the two keeps the header from flickering when scrolling stops near the top.
const COMPACT_ABOVE = 16;
const FULL_AT = 4;

/** Space left above a section's title after following its link. */
const TITLE_OFFSET = 24;

const SCROLL_KEYS = ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ', 'Tab'];

const titleOf = (scroller: HTMLElement, id: string) =>
  scroller.querySelector<HTMLElement>(`[id="${id}"] .section-title`);

/**
 * Tracks the scroll container: whether the header should be compact and which section
 * is being read. Also scrolls to a section and moves focus to its title; that section then
 * stays current until the visitor scrolls, even if the page ends before reaching its title.
 */
export const useSectionScroll = (sections: SectionDeclaration[]) => {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [compact, setCompact] = useState(false);
  const [currentId, setCurrentId] = useState(sections[0]?.id);
  /** A link was followed and the visitor hasn't scrolled since. */
  const followedLink = useRef(false);
  /** The visitor's last action was one that can scroll, so scroll events count as theirs. */
  const visitorInput = useRef(false);

  useLayoutEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return undefined;

    const update = () => {
      const { scrollTop, scrollHeight, clientHeight } = scroller;
      setCompact((was) => scrollTop > (was ? FULL_AT : COMPACT_ABOVE));
      if (followedLink.current) return;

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

    const handleScroll = () => {
      if (visitorInput.current) followedLink.current = false;
      update();
    };
    // Scroll events don't say who caused them: a link, a role that opened, or the visitor.
    const handleInput = () => {
      visitorInput.current = true;
    };
    // Keyboard clicks included: a role that opens can move the page, whatever was pressed to reach it.
    const handleClick = () => {
      visitorInput.current = false;
    };
    const handleKeyDown = ({ key }: KeyboardEvent) => {
      if (SCROLL_KEYS.includes(key)) handleInput();
    };
    const handleMouseDown = ({ target, button }: MouseEvent) => {
      // On the scrollbar, or the middle button, which starts autoscroll.
      if (target === scroller || button === 1) handleInput();
    };

    update();
    scroller.addEventListener('scroll', handleScroll, { passive: true });
    scroller.addEventListener('wheel', handleInput, { passive: true });
    scroller.addEventListener('touchmove', handleInput, { passive: true });
    scroller.addEventListener('mousedown', handleMouseDown);
    scroller.addEventListener('click', handleClick);
    window.addEventListener('keydown', handleKeyDown);
    // Opening a role or resizing the window moves the sections without a scroll event.
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(update);
    [scroller, ...Array.from(scroller.children)].forEach((el) => observer?.observe(el));
    return () => {
      scroller.removeEventListener('scroll', handleScroll);
      scroller.removeEventListener('wheel', handleInput);
      scroller.removeEventListener('touchmove', handleInput);
      scroller.removeEventListener('mousedown', handleMouseDown);
      scroller.removeEventListener('click', handleClick);
      window.removeEventListener('keydown', handleKeyDown);
      observer?.disconnect();
    };
  }, [sections]);

  const goTo = useCallback(
    (id: string) => {
      const scroller = scrollerRef.current;
      const title = scroller && titleOf(scroller, id);
      if (!scroller || !title) return;

      followedLink.current = true;
      visitorInput.current = false;
      setCurrentId(id);

      const titleTop =
        title.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop;
      const reducedMotion = window.matchMedia?.(PREFERS_REDUCED_MOTION).matches;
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
