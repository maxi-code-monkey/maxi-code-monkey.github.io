import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import WorkExperience from '.';
import { WorkExperiences } from '../../constants/work-experiences';
import { personalProjects } from '../../constants/personal-projects';
import { groupStack } from '../../constants/tech-groups';

const renderSection = () =>
  render(<WorkExperience id="work-experience" number="03." title="Work Experience" />);

const openRoles = () =>
  screen
    .getAllByRole('button')
    .filter((button) => button.getAttribute('aria-expanded') === 'true')
    .map((button) => button.textContent);

describe('WorkExperience', () => {
  it('starts with every role closed', () => {
    renderSection();
    expect(openRoles()).toEqual([]);
    expect(screen.queryByRole('link', { name: /^Visit/ })).not.toBeInTheDocument();
  });

  it('opens one role at a time and closes it on a second click', () => {
    renderSection();
    const equinox = screen.getByRole('button', { name: /Equinox/ });

    userEvent.click(screen.getByRole('button', { name: /DevBase/ }));
    expect(openRoles()).toEqual([expect.stringContaining('DevBase')]);

    userEvent.click(equinox);
    expect(openRoles()).toEqual([expect.stringContaining('Equinox')]);

    userEvent.click(equinox);
    expect(openRoles()).toEqual([]);
  });

  it('links the open role to its site and says it opens in a new tab', () => {
    renderSection();
    userEvent.click(screen.getByRole('button', { name: /Arionkoder/ }));
    const link = screen.getByRole('link', { name: 'Visit Arionkoder (opens in a new tab)' });
    expect(link).toHaveAttribute('href', 'https://www.arionkoder.com/');
    expect(link).toHaveAttribute('target', '_blank');
  });
});

describe('groupStack', () => {
  it('groups a stack in display order and drops empty groups', () => {
    expect(groupStack(['AWS', 'NodeJS', 'ReactJS'])).toEqual([
      { label: 'Frontend', items: ['ReactJS'] },
      { label: 'Backend', items: ['NodeJS'] },
      { label: 'Platform', items: ['AWS'] },
    ]);
  });

  it('keeps unlisted technologies under Other', () => {
    expect(groupStack(['Elixir'])).toEqual([{ label: 'Other', items: ['Elixir'] }]);
  });

  it('knows every technology used in the work history and the personal projects', () => {
    const labels = [...WorkExperiences, ...personalProjects]
      .flatMap(({ stack }) => groupStack(stack))
      .map(({ label }) => label);
    expect(labels).not.toContain('Other');
  });
});
