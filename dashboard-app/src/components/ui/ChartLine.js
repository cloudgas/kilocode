import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { functionRegistry, resolveDataPath, interpolateTemplate } from '@/lib/functions';
export const ChartLine = React.memo(({ config, businessData }) => {
    const { title, dataPath, data = [], xAxisKey = 'name', yAxisKey = 'value', colors = ['#3b82f6'], visible } = config;
    const isVisible = useMemo(() => {
        if (!visible)
            return true;
        return functionRegistry.evaluate(visible, { data: { data }, businessData });
    }, [visible, data, businessData]);
    const chartData = useMemo(() => {
        if (dataPath) {
            const resolved = resolveDataPath(dataPath, businessData);
            return resolved || [];
        }
        return data;
    }, [dataPath, data, businessData]);
    const interpolatedTitle = useMemo(() => {
        if (!title)
            return null;
        return interpolateTemplate(title, businessData || {});
    }, [title, businessData]);
    if (!isVisible)
        return null;
    if (!chartData || chartData.length === 0) {
        return (_jsxs("div", { className: "bg-white rounded-lg shadow p-4 border border-gray-200", children: [interpolatedTitle && _jsx("h3", { className: "text-lg font-medium mb-4", children: interpolatedTitle }), _jsx("div", { className: "flex items-center justify-center h-64 text-gray-500", children: "No data available" })] }));
    }
    return (_jsxs("div", { className: "bg-white rounded-lg shadow p-4 border border-gray-200", children: [interpolatedTitle && _jsx("h3", { className: "text-lg font-medium mb-4", children: interpolatedTitle }), _jsx("div", { className: "h-64", children: _jsx(ResponsiveContainer, { width: "100%", height: "100%", children: _jsxs(LineChart, { data: chartData, children: [_jsx(CartesianGrid, { strokeDasharray: "3 3", stroke: "#e5e7eb" }), _jsx(XAxis, { dataKey: xAxisKey, stroke: "#6b7280", fontSize: 12 }), _jsx(YAxis, { stroke: "#6b7280", fontSize: 12 }), _jsx(Tooltip, { contentStyle: { backgroundColor: 'white', border: '1px solid #e5e7eb' }, labelStyle: { color: '#374151' } }), _jsx(Line, { type: "monotone", dataKey: yAxisKey, stroke: colors[0], strokeWidth: 2, dot: { r: 4 }, activeDot: { r: 6 } })] }) }) })] }));
});
ChartLine.displayName = 'ChartLine';
