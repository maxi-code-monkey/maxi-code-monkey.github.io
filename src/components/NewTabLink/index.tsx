import React from 'react';
import { Link } from '@mui/material';
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';

import { styles } from './styles';

interface Props {
  text: string;
  href: string;
  /** Accessible name, when the text alone doesn't say where it goes. Starts with the text. */
  label?: string;
}

/** Text link to another site. Its accessible name says that it opens in a new tab. */
const NewTabLink = ({ text, href, label = text }: Props) => (
  <Link
    href={href}
    target="_blank"
    rel="noreferrer"
    aria-label={`${label} (opens in a new tab)`}
    sx={styles.link}
  >
    {text}
    <ArrowOutwardIcon sx={styles.icon} />
  </Link>
);

export default NewTabLink;
