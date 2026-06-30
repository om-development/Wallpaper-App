import React, { ReactNode } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { Screen } from '../shared/ui/Screen';
import { ErrorState } from '../shared/ui/ErrorState';

interface Props {
  children: ReactNode;
}

/**
 * Simple error boundary that catches JavaScript errors in its child component tree.
 * Displays a styled error screen using our shared UI primitives.
 */
export class ErrorBoundary extends React.Component<Props> {
  state: { hasError: boolean; error?: Error } = { hasError: false };

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // TODO: integrate with logging/telemetry if needed
    console.error('ErrorBoundary caught an error', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <Screen>
          <ErrorState
            title="Something went wrong"
            description={this.state.error?.message || 'An unexpected error occurred.'}
          />
        </Screen>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
