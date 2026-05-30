import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import React, { useMemo, useState, useCallback } from 'react';
import { functionRegistry, interpolateTemplate } from '@/lib/functions';
export const Modal = React.memo(({ config, businessData }) => {
    const { title, trigger, body, footerActions, visible } = config;
    const [isOpen, setIsOpen] = useState(false);
    const isTriggerVisible = useMemo(() => {
        if (!visible)
            return true;
        return functionRegistry.evaluate(visible, { data: {}, businessData });
    }, [visible, businessData]);
    const interpolatedTitle = useMemo(() => {
        if (!title)
            return 'Modal';
        return interpolateTemplate(title, businessData || {});
    }, [title, businessData]);
    const interpolatedBody = useMemo(() => {
        if (!body)
            return '';
        return interpolateTemplate(body, businessData || {});
    }, [body, businessData]);
    const handleAction = useCallback((action) => {
        functionRegistry.evaluate(action, { data: {}, businessData });
        setIsOpen(false);
    }, [businessData]);
    if (!isTriggerVisible)
        return null;
    return (_jsxs(_Fragment, { children: [trigger && (_jsx("button", { onClick: () => setIsOpen(true), className: "px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700", children: trigger.label || 'Open' })), isOpen && (_jsx("div", { className: "fixed inset-0 z-50 overflow-y-auto", children: _jsxs("div", { className: "flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0", children: [_jsx("div", { className: "fixed inset-0 transition-opacity", onClick: () => setIsOpen(false), children: _jsx("div", { className: "absolute inset-0 bg-gray-500 opacity-75" }) }), _jsxs("div", { className: "inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full", children: [_jsx("div", { className: "bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4", children: _jsx("div", { className: "sm:flex sm:items-start", children: _jsxs("div", { className: "mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full", children: [_jsx("h3", { className: "text-lg leading-6 font-medium text-gray-900 mb-4", children: interpolatedTitle }), _jsx("div", { className: "text-sm text-gray-500", children: _jsx("p", { children: interpolatedBody }) })] }) }) }), footerActions && footerActions.length > 0 && (_jsxs("div", { className: "bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse", children: [footerActions.map((action, idx) => (_jsx("button", { onClick: () => handleAction(action.action), className: `w-full inline-flex justify-center rounded-md border border-transparent shadow-sm sm:ml-3 sm:w-auto px-4 py-2 text-base font-medium text-white focus:outline-none ${action.variant === 'danger'
                                                ? 'bg-red-600 hover:bg-red-700'
                                                : action.variant === 'secondary'
                                                    ? 'bg-gray-600 hover:bg-gray-700'
                                                    : 'bg-blue-600 hover:bg-blue-700'}`, children: interpolateTemplate(action.label, businessData || {}) }, idx))), _jsx("button", { onClick: () => setIsOpen(false), className: "mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm bg-white px-4 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 sm:mt-0 sm:w-auto", children: "Close" })] }))] })] }) }))] }));
});
Modal.displayName = 'Modal';
