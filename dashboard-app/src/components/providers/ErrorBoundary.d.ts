import React from 'react';
interface ErrorBoundaryState {
    hasError: boolean;
    error: Error | null;
}
interface ErrorBoundaryProps {
    children: React.ReactNode;
    onReset?: () => void;
    fallbackMessage?: string;
}
export declare class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
    constructor(props: ErrorBoundaryProps);
    static getDerivedStateFromError(error: Error): ErrorBoundaryState;
    componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void;
    handleRetry: () => void;
    render(): React.ReactNode;
}
export {};
