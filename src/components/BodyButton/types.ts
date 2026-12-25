import type React from 'react';

export type ButtonSize = 'BIG' | 'MEDIUM';

export interface Props {
  text: string;
  /** With an address it renders a link, otherwise a real button. */
  href?: string;
  /** File name to save the address as. The link then downloads instead of opening. */
  download?: string;
  /** Accessible name, when the text alone doesn't say what will happen. */
  ariaLabel?: string;
  /** Id of the element that describes it, when several buttons share a text. */
  ariaDescribedBy?: string;
  /** For the button. A link only follows its address. */
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  /** Shown after the text. */
  icon?: React.ReactNode;
  buttonVariant?: 'outlined' | 'contained';
  size?: ButtonSize;
}
