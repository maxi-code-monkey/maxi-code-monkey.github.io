import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';

import QuoteList from '.';
import { Quote } from './types';

const make = (name: string, quote: string[] = [`${name} says hi`]): Quote => ({
  name,
  quote,
  position: `${name} position`,
  linkedinProfileUrl: `https://example.com/${name}`,
  image: '',
});

const quotes = [make('Ann'), make('Bob', ['Bob lead', 'Bob more']), make('Cy')];

const visibleNames = () => screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent);

describe('QuoteList', () => {
  it('shows exactly one quote, the first by default', () => {
    render(<QuoteList quotes={quotes} />);
    expect(visibleNames()).toEqual(['Ann']);
    expect(screen.getByText('Ann says hi')).toBeInTheDocument();
  });

  it('renders one tab per quote and marks the first as selected', () => {
    render(<QuoteList quotes={quotes} />);
    const tabs = screen.getAllByRole('tab');
    expect(tabs.map((t) => t.getAttribute('aria-label'))).toEqual(['Ann', 'Bob', 'Cy']);
    expect(tabs.map((t) => t.getAttribute('aria-selected'))).toEqual(['true', 'false', 'false']);
  });

  it('clicking a tab shows only that quote', () => {
    render(<QuoteList quotes={quotes} />);
    userEvent.click(screen.getByRole('tab', { name: 'Cy' }));
    expect(visibleNames()).toEqual(['Cy']);
    expect(screen.queryByText('Ann says hi')).toBeNull();
    expect(screen.getByRole('tab', { name: 'Cy' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tab', { name: 'Ann' })).toHaveAttribute('aria-selected', 'false');
  });

  it('Enter on a focused tab selects it', () => {
    render(<QuoteList quotes={quotes} />);
    const tab = screen.getByRole('tab', { name: 'Bob' });
    tab.focus();
    userEvent.keyboard('{Enter}');
    expect(visibleNames()).toEqual(['Bob']);
  });

  it('Space on a focused tab selects it', () => {
    render(<QuoteList quotes={quotes} />);
    screen.getByRole('tab', { name: 'Cy' }).focus();
    userEvent.keyboard(' ');
    expect(visibleNames()).toEqual(['Cy']);
  });

  it('shows the position and links the name to LinkedIn', () => {
    render(<QuoteList quotes={quotes} />);
    expect(screen.getByText('Ann position')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Ann/ })).toHaveAttribute('href', 'https://example.com/Ann');
  });

  it('shows every paragraph of a multi-paragraph quote', () => {
    render(<QuoteList quotes={quotes} />);
    userEvent.click(screen.getByRole('tab', { name: 'Bob' }));
    expect(screen.getByText('Bob lead')).toBeInTheDocument();
    expect(screen.getByText('Bob more')).toBeInTheDocument();
  });

  it('renders nothing for an empty list', () => {
    const { container } = render(<QuoteList quotes={[]} />);
    expect(container).toBeEmptyDOMElement();
  });

  it('renders without key warnings', () => {
    const spy = jest.spyOn(console, 'error').mockImplementation(() => {});
    render(<QuoteList quotes={quotes} />);
    expect(spy).not.toHaveBeenCalled();
    spy.mockRestore();
  });
});
