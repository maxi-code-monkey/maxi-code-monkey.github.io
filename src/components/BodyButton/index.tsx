import React from 'react';
import { Button } from '@mui/material';

import { styles } from './styles';
import type { Props } from './types';

const BodyButton = ({
  text,
  href,
  download,
  ariaLabel,
  ariaDescribedBy,
  onClick,
  icon,
  buttonVariant = 'outlined',
  size = 'BIG',
}: Props) => {
  const look = {
    'aria-label': ariaLabel,
    'aria-describedby': ariaDescribedBy,
    color: 'secondary',
    disableElevation: true,
    endIcon: icon,
    sx: styles[size],
    variant: buttonVariant,
  } as const;

  if (!href) {
    return (
      <Button {...look} onClick={onClick}>
        {text}
      </Button>
    );
  }

  // An email link in a new tab would leave an empty tab behind, and a download needs none.
  const opensNewTab = !download && !href.startsWith('mailto:');

  return (
    <Button
      {...look}
      href={href}
      download={download}
      {...(opensNewTab && { target: '_blank', rel: 'noopener noreferrer' })}
    >
      {text}
    </Button>
  );
};

export default BodyButton;
