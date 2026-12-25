import React from 'react';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import PersonalProjects from '.';
import type { PersonalProject } from '../../constants/personal-projects';

const facts = (name: string) => ({
  name,
  year: '2026',
  url: `https://example.com/${name.toLowerCase()}`,
  tagline: `${name} in one line.`,
  summary: `${name} in a few sentences.`,
  stack: ['ReactJS'],
  decisions: [],
  built: 'With care.',
  posterScreen: 0,
});

const withTwoLooks = (name: string): PersonalProject => ({
  ...facts(name),
  screens: [
    { label: 'Home', alt: `The home of ${name}`, night: `${name}-night.jpg`, day: `${name}-day.jpg` },
  ],
});

const withOneLook = (name: string): PersonalProject => ({
  ...facts(name),
  screens: [
    {
      label: 'Home',
      alt: `The home of ${name}`,
      image: `${name}.jpg`,
      video: { src: 'home.mp4', caption: 'Going home', description: 'Someone goes home' },
    },
  ],
});

// Made up, in order of importance.
const projects = ['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry', 'Fig'].map(withTwoLooks);

const renderSection = (list: PersonalProject[]) =>
  render(
    <PersonalProjects id="personal-projects" number="04." title="Personal Projects" projects={list} />
  );

const article = (name: string) => within(screen.getByRole('article', { name }));

describe('PersonalProjects', () => {
  it('shows every project with its name, text and live link, in the order of the data', () => {
    renderSection(projects);

    expect(
      screen.getAllByRole('heading', { level: 3 }).map((heading) => heading.textContent)
    ).toEqual(['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry', 'Fig']);
    expect(screen.getAllByRole('article')).toHaveLength(6);
    projects.forEach(({ name, url }) => {
      expect(article(name).getByText(new RegExp(`^${name} in `))).toBeInTheDocument();
      expect(
        article(name).getByRole('link', { name: `Visit ${name} (opens in a new tab)` })
      ).toHaveAttribute('href', url);
    });
  });

  it.each([
    [2, ['Apple', 'Banana']],
    [3, ['Apple']],
    [4, ['Apple']],
    [5, ['Apple']],
    [6, ['Apple']],
  ])('with %i projects, gives the summary to the large cards and the tagline to the rest', (count, large) => {
    renderSection(projects.slice(0, count));

    projects.slice(0, count).forEach(({ name, summary, tagline }) => {
      const isLarge = large.includes(name);
      expect(article(name).getByText(isLarge ? summary : tagline)).toBeInTheDocument();
      expect(article(name).queryByText(isLarge ? tagline : summary)).not.toBeInTheDocument();
    });
  });

  it('gives a project on its own a poster, and several none', () => {
    const { unmount } = renderSection(projects.slice(0, 1));
    expect(article('Apple').getByRole('button', { name: "See how it's built" })).toBeInTheDocument();
    unmount();

    renderSection(projects.slice(0, 2));
    expect(screen.queryByRole('button', { name: "See how it's built" })).not.toBeInTheDocument();
  });

  const openCaseStudy = (name: string) => {
    userEvent.click(article(name).getByRole('button', { name }));
    return screen.getByRole('dialog', { name });
  };

  const expectClosed = async (name: string) => {
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(article(name).getByRole('button', { name })).toHaveFocus();
  };

  it('opens the case study named after the project, and returns focus to its card', async () => {
    renderSection(projects);

    const caseStudy = within(openCaseStudy('Cherry'));
    expect(caseStudy.getByText('Cherry in a few sentences.')).toBeInTheDocument();
    userEvent.click(caseStudy.getByRole('button', { name: 'Close' }));

    await expectClosed('Cherry');
  });

  it('opens one case study after another, and Back closes the second one', async () => {
    renderSection(projects);

    openCaseStudy('Apple');
    userEvent.keyboard('{esc}');
    await expectClosed('Apple');
    openCaseStudy('Date');
    window.history.back();

    await expectClosed('Date');
  });

  it('keeps the live link apart from the case study', () => {
    renderSection(projects);

    userEvent.click(article('Date').getByRole('link', { name: /^Visit Date/ }));

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('offers Night and Day only on the large card', () => {
    renderSection(projects);

    expect(screen.getAllByRole('group', { name: 'Screenshot theme' })).toHaveLength(1);
    userEvent.click(article('Apple').getByRole('button', { name: 'Day' }));

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(
      screen.getByRole('img', { name: 'The home of Apple (Day theme)' })
    ).toHaveAttribute('src', 'Apple-day.jpg');
  });

  it("follows the choice made in a project's case study, on its card only", async () => {
    renderSection(projects);

    const caseStudy = within(openCaseStudy('Banana'));
    userEvent.click(caseStudy.getByRole('button', { name: 'Day' }));
    userEvent.keyboard('{esc}');
    await expectClosed('Banana');

    expect(screen.getAllByRole('img').map((image) => image.getAttribute('src'))).toEqual([
      'Apple-night.jpg',
      'Banana-day.jpg',
      'Cherry-night.jpg',
      'Date-night.jpg',
      'Elderberry-night.jpg',
      'Fig-night.jpg',
    ]);
  });

  it.each([
    ['a poster', [withOneLook('Grape')], "See how it's built"],
    ['a card', [withOneLook('Grape'), withOneLook('Honeydew')], 'Grape'],
  ])('offers no theme for a project with a single look, in %s nor in its case study', (_, list, button) => {
    renderSection(list);

    const expectNoTheme = (element: HTMLElement) => {
      const place = within(element);
      expect(place.getByRole('img')).toHaveAccessibleName('The home of Grape');
      expect(place.getByRole('img')).toHaveAttribute('src', 'Grape.jpg');
      expect(place.queryByRole('group', { name: 'Screenshot theme' })).not.toBeInTheDocument();
    };

    expectNoTheme(screen.getByRole('article', { name: 'Grape' }));
    userEvent.click(article('Grape').getByRole('button', { name: button }));
    const dialog = screen.getByRole('dialog', { name: 'Grape' });
    expectNoTheme(dialog);

    const caseStudy = within(dialog);
    userEvent.click(caseStudy.getByRole('button', { name: 'Videos' }));
    expect(caseStudy.getByText('Going home')).toBeInTheDocument();
    expect(caseStudy.queryByRole('button', { name: 'Night' })).not.toBeInTheDocument();
  });
});
