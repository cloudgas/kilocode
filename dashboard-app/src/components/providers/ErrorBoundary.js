import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React from 'react';
export class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        Object.defineProperty(this, "handleRetry", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: () => {
                this.setState({ hasError: false, error: null });
                if (this.props.onReset) {
                    this.props.onReset();
                }
            }
        });
        this.state = { hasError: false, error: null };
    }
    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }
    componentDidCatch(error, errorInfo) {
        console.error('ErrorBoundary caught an error:', error, errorInfo);
    }
    render() {
        if (this.state.hasError) {
            const message = this.props.fallbackMessage || this.state.error?.message || 'Something went wrong';
            return (_jsxs("div", { className: "flex flex-col items-center justify-center p-6 bg-red-50 border border-red-200 rounded-lg", children: [_jsx("div", { className: "text-red-600 mb-4", children: _jsx("svg", { className: "w-12 h-12 mx-auto", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: _jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M12 9v2m0 4h.01m-6.772 4h13.544c1.636 0 3.123-1.003 3.732-2.518a3.75 3.75 0 00-1.76-4.884L7.27 6.232A3.75 3.75 0 003.538 11.116a3.75 3.75 0 001.76 4.884z" }) }) }), _jsx("h3", { className: "text-lg font-semibold text-red-800 mb-2", children: "Error" }), _jsx("p", { className: "text-red-600 mb-4 text-center", children: message }), _jsx("button", { onClick: this.handleRetry, className: "px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors", children: "Retry" })] }));
        }
        return this.props.children;
    }
}
