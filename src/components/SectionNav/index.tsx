import React from 'react';
import { Box } from '@mui/material';

import type { SectionDeclaration } from '../../constants/sections';

import { styles } from './styles';

interface Props {
  sections: SectionDeclaration[];
  /** Id of the section being read. */
  currentId?: string;
  onSelect: (id: string) => void;
}

/** Bottom bar with a link to every section, for the widths where the layout stacks. */
const SectionNav = ({ sections, currentId, onSelect }: Props) => {
  const handleClick = (event: React.MouseEvent, id: string) => {
    // Leave "open in a new tab" and similar to the browser.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onSelect(id);
  };

  return (
    <Box component="nav" aria-label="Sections" sx={styles.container}>
      {sections.map(({ id, title, Icon }) => (
        <Box
          key={id}
          component="a"
          href={`#${id}`}
          aria-current={id === currentId ? 'location' : undefined}
          onClick={(event: React.MouseEvent) => handleClick(event, id)}
          sx={styles.link}
        >
          <Icon className="icon" />
          {title}
        </Box>
      ))}
    </Box>
  );
};

export default SectionNav;
