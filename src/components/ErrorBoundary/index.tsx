/* eslint-disable react/state-in-constructor */
import { Button } from '@mui/material';
import React from 'react';

interface Props {
  children?: React.ReactNode;
  onReset?: () => void;
}

interface State {
  error: Error | null;
}

export default class ErrorBoundary extends React.Component<Props, State> {
  public state: State = { error: null };

  public componentDidCatch(error: Error) {
    this.setState({ error });
  }

  public render() {
    const { error } = this.state;
    const { children } = this.props;
    if (error) {
      return (
        <>
          <pre>{error.message}</pre>
          <Button
            onClick={() => {
              const { onReset } = this.props;
              this.setState({ error: null });
              onReset?.();
            }}
          >
            RESET
          </Button>
        </>
      );
    }
    return children;
  }
}
