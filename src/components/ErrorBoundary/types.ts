import type React from 'react';

export interface Props {
  children?: React.ReactNode;
  onReset?: () => void;
}

export interface State {
  error: Error | null;
}
