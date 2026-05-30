import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useMemo } from 'react';
import { functionRegistry, interpolateTemplate } from '@/lib/functions';
const TrendIcon = ({ direction }) => {
    if (direction === 'up')
        return _jsx("span", { className: "text-green-500", children: "\u2197" });
    if (direction === 'down')
        return _jsx("span", { className: "text-red-500", children: "\u2198" });
    return _jsx("span", { className: "text-gray-500", children: "\u2192" });
};
export const KpiCard = React.memo(({ config, businessData }) => {
    const { label, value, prefix = '', suffix = '', trend, sparkline, comparison, visible, formatter, title } = config;
    const isVisible = useMemo(() => {
        if (!visible)
            return true;
        return functionRegistry.evaluate(visible, { data: { value, label }, businessData });
    }, [visible, value, label, businessData]);
    const resolvedValue = useMemo(() => {
        if (formatter) {
            return functionRegistry.format(formatter, { data: { value, label }, businessData });
        }
        return value;
    }, [formatter, value, label, businessData]);
    const interpolatedTitle = useMemo(() => {
        if (!title)
            return label;
        return interpolateTemplate(title, businessData || {});
    }, [title, label, businessData]);
    const interpolatedLabel = useMemo(() => {
        return interpolateTemplate(label, businessData || {});
    }, [label, businessData]);
    const displayValue = useMemo(() => {
        const val = resolvedValue ?? '';
        return `${prefix}${val}${suffix}`;
    }, [prefix, resolvedValue, suffix]);
    if (!isVisible)
        return null;
    return (_jsxs("div", { className: "bg-white rounded-lg shadow p-4 border border-gray-200", children: [_jsxs("div", { className: "flex justify-between items-start mb-2", children: [_jsx("h3", { className: "text-sm font-medium text-gray-500", children: interpolatedLabel }), trend && (_jsxs("div", { className: "flex items-center text-xs", children: [_jsx(TrendIcon, { direction: trend.direction || (trend.value >= 0 ? 'up' : 'down') }), _jsx("span", { className: "ml-1", children: trend.label || `${Math.abs(trend.value)}%` })] }))] }), _jsx("div", { className: "text-2xl font-bold text-gray-900", children: displayValue }), sparkline && sparkline.length > 0 && (_jsx("div", { className: "mt-3 h-8 flex items-end space-x-0.5", children: sparkline.map((v, i) => (_jsx("div", { className: "bg-blue-500 flex-1", style: { height: `${Math.max(10, (v / Math.max(...sparkline)) * 100)}%` } }, i))) })), comparison && (_jsxs("div", { className: "mt-2 text-xs text-gray-500", children: [comparison.label, ": ", _jsx("span", { className: "font-medium", children: comparison.value })] }))] }));
});
KpiCard.displayName = 'KpiCard';
