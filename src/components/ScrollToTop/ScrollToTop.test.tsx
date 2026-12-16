import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';

import ScrollToTop from '.';

type ObserverCallback = (entries: Array<{ isIntersecting: boolean }>) => void;

let trigger: ObserverCallback;

beforeEach(() => {
  (global as any).IntersectionObserver = class {
    constructor(cb: ObserverCallback) {
      trigger = cb;
    }
    observe() {}
    disconnect() {}
  };
});

const setVisible = (isIntersecting: boolean) =>
  act(() => trigger([{ isIntersecting }]));

const renderInScroller = () => {
  const scrollTo = jest.fn();
  const utils = render(
    <div data-testid="scroller" style={{ overflowY: 'auto' }}>
      <ScrollToTop>
        <p>content</p>
      </ScrollToTop>
    </div>
  );
  (screen.getByTestId('scroller') as HTMLElement).scrollTo = scrollTo;
  return { scrollTo, ...utils };
};

test('button is hidden until the wrapped content is on screen', () => {
  renderInScroller();
  expect(screen.getByLabelText('scroll to top').parentElement).toHaveStyle('opacity: 0');
  setVisible(true);
  expect(screen.getByLabelText('scroll to top').parentElement).not.toHaveStyle('opacity: 0');
});

test('click scrolls the nearest scrollable ancestor to the top', () => {
  const { scrollTo } = renderInScroller();
  setVisible(true);
  fireEvent.click(screen.getByLabelText('scroll to top'));
  expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
});
