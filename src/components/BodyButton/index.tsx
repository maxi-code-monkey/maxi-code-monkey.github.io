import React from 'react';
import { Button } from '@mui/material';
import { styles } from './styles';

export type ButtonSize = 'BIG' | 'MEDIUM';

interface Props {
  text: string;
  /** With an address it renders a link, otherwise a real button. */
  href?: string;
  /** File name to save the address as. The link then downloads instead of opening. */
  download?: string;
  /** Accessible name, when the text alone doesn't say what will happen. */
  ariaLabel?: string;
  /** Shown after the text. */
  icon?: React.ReactNode;
  buttonVariant?: 'outlined' | 'contained';
  size?: ButtonSize;
}

const BodyButton = ({
  text,
  href,
  download,
  ariaLabel,
  icon,
  buttonVariant = 'outlined',
  size = 'BIG',
}: Props) => {
  const look = {
    'aria-label': ariaLabel,
    color: 'secondary',
    disableElevation: true,
    endIcon: icon,
    sx: styles[size],
    variant: buttonVariant,
  } as const;

  if (!href) return <Button {...look}>{text}</Button>;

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
