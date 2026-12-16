import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';

import QuoteList from '.';
import { Quote } from './types';

const make = (name: string): Quote => ({
  name,
  quote: [`${name} says hi`],
  position: 'Dev',
  linkedinProfileUrl: 'https://example.com',
  image: '',
});

const quotes = [make('Ann'), make('Bob'), make('Cy')];

const visibleNames = () => screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent);

describe('QuoteList', () => {
  it('shows exactly one quote, the first by default', () => {
    render(<QuoteList quotes={quotes} />);
    expect(visibleNames()).toEqual(['Ann']);
  });

  it('next wraps from last to first', () => {
    render(<QuoteList quotes={quotes} />);
    const next = screen.getByRole('button', { name: /next/i });
    userEvent.click(next);
    expect(visibleNames()).toEqual(['Bob']);
    userEvent.click(next);
    userEvent.click(next);
    expect(visibleNames()).toEqual(['Ann']);
  });

  it('previous wraps from first to last', () => {
    render(<QuoteList quotes={quotes} />);
    userEvent.click(screen.getByRole('button', { name: /previous/i }));
    expect(visibleNames()).toEqual(['Cy']);
  });

  it('bullet click selects that quote', () => {
    render(<QuoteList quotes={quotes} />);
    userEvent.click(screen.getByRole('button', { name: /show quote 3/i }));
    expect(visibleNames()).toEqual(['Cy']);
  });

  it('hides controls for a single quote', () => {
    render(<QuoteList quotes={[quotes[0]]} />);
    expect(visibleNames()).toEqual(['Ann']);
    expect(screen.queryByRole('button', { name: /next|previous|show quote/i })).toBeNull();
  });

  it('renders without key warnings', () => {
    const spy = jest.spyOn(console, 'error').mockImplementation(() => {});
    render(<QuoteList quotes={quotes} />);
    expect(spy).not.toHaveBeenCalled();
    spy.mockRestore();
  });
});
