import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useMemo, useState, useCallback } from 'react';
import { functionRegistry, resolveDataPath, interpolateTemplate } from '@/lib/functions';
export const DataTable = React.memo(({ config, businessData }) => {
    const { title, dataPath, columns = [], data = [], pageSize = 10, rowActions, visible } = config;
    const [sortConfig, setSortConfig] = useState(null);
    const [filterValues, setFilterValues] = useState({});
    const [currentPage, setCurrentPage] = useState(1);
    const isVisible = useMemo(() => {
        if (!visible)
            return true;
        return functionRegistry.evaluate(visible, { data: { data }, businessData });
    }, [visible, data, businessData]);
    const tableData = useMemo(() => {
        if (dataPath) {
            const resolved = resolveDataPath(dataPath, businessData);
            return resolved || [];
        }
        return data;
    }, [dataPath, data, businessData]);
    const filteredData = useMemo(() => {
        if (!tableData || tableData.length === 0)
            return [];
        return tableData.filter((row) => {
            for (const [key, filterValue] of Object.entries(filterValues)) {
                if (filterValue && String(row[key] ?? '').toLowerCase().includes(filterValue.toLowerCase())) {
                    continue;
                }
                else if (filterValue) {
                    return false;
                }
            }
            return true;
        });
    }, [tableData, filterValues]);
    const sortedData = useMemo(() => {
        if (!filteredData || filteredData.length === 0)
            return [];
        if (!sortConfig)
            return filteredData;
        return [...filteredData].sort((a, b) => {
            const aVal = a[sortConfig.key];
            const bVal = b[sortConfig.key];
            if (aVal == null)
                return 1;
            if (bVal == null)
                return -1;
            const comparison = aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
            return sortConfig.direction === 'asc' ? comparison : -comparison;
        });
    }, [filteredData, sortConfig]);
    const paginatedData = useMemo(() => {
        const start = (currentPage - 1) * pageSize;
        return sortedData.slice(start, start + pageSize);
    }, [sortedData, currentPage, pageSize]);
    const totalPages = Math.ceil(sortedData.length / pageSize) || 1;
    const handleSort = useCallback((key) => {
        setSortConfig((prev) => {
            if (!prev || prev.key !== key) {
                return { key, direction: 'asc' };
            }
            return { key, direction: prev.direction === 'asc' ? 'desc' : 'asc' };
        });
    }, []);
    const handleFilterChange = useCallback((key, value) => {
        setFilterValues((prev) => ({ ...prev, [key]: value }));
        setCurrentPage(1);
    }, []);
    const interpolatedTitle = useMemo(() => {
        if (!title)
            return null;
        return interpolateTemplate(title, businessData || {});
    }, [title, businessData]);
    if (!isVisible)
        return null;
    if (!columns || columns.length === 0) {
        return (_jsxs("div", { className: "bg-white rounded-lg shadow p-4 border border-gray-200", children: [interpolatedTitle && _jsx("h3", { className: "text-lg font-medium mb-4", children: interpolatedTitle }), _jsx("div", { className: "text-gray-500", children: "No columns configured" })] }));
    }
    return (_jsxs("div", { className: "bg-white rounded-lg shadow p-4 border border-gray-200", children: [interpolatedTitle && _jsx("h3", { className: "text-lg font-medium mb-4", children: interpolatedTitle }), _jsx("div", { className: "overflow-x-auto", children: _jsxs("table", { className: "min-w-full divide-y divide-gray-200", children: [_jsx("thead", { className: "bg-gray-50", children: _jsxs("tr", { children: [columns.map((col) => (_jsxs("th", { className: "px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider", children: [_jsxs("div", { className: "flex items-center space-x-1", children: [_jsx("span", { children: interpolateTemplate(col.label, businessData || {}) }), col.sortable && (_jsx("button", { onClick: () => handleSort(col.key), className: "hover:text-gray-700", children: sortConfig?.key === col.key ? (sortConfig.direction === 'asc' ? '↑' : '↓') : '↕' }))] }), col.filterable && (_jsx("input", { type: "text", placeholder: `Filter ${col.label}`, value: filterValues[col.key] || '', onChange: (e) => handleFilterChange(col.key, e.target.value), className: "mt-1 block w-full text-xs border-gray-300 rounded" }))] }, col.key))), rowActions && rowActions.length > 0 && (_jsx("th", { className: "px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase", children: "Actions" }))] }) }), _jsx("tbody", { className: "bg-white divide-y divide-gray-200", children: paginatedData.length === 0 ? (_jsx("tr", { children: _jsx("td", { colSpan: columns.length + (rowActions ? 1 : 0), className: "text-center py-4 text-gray-500", children: "No data available" }) })) : (paginatedData.map((row, i) => (_jsxs("tr", { children: [columns.map((col) => (_jsx("td", { className: "px-4 py-2 text-sm text-gray-900", children: String(row[col.key] ?? '-') }, col.key))), rowActions && rowActions.length > 0 && (_jsx("td", { className: "px-4 py-2 text-sm", children: _jsx("div", { className: "flex space-x-2", children: rowActions.map((action, idx) => (_jsx("button", { onClick: () => functionRegistry.evaluate(action.action, { data: row, businessData }), className: "text-xs px-2 py-1 bg-gray-100 hover:bg-gray-200 rounded", children: interpolateTemplate(action.label, { ...businessData, ...row }) }, idx))) }) }))] }, i)))) })] }) }), totalPages > 1 && (_jsxs("div", { className: "mt-4 flex justify-between items-center", children: [_jsxs("div", { className: "text-sm text-gray-500", children: ["Page ", currentPage, " of ", totalPages] }), _jsxs("div", { className: "flex space-x-2", children: [_jsx("button", { onClick: () => setCurrentPage((p) => Math.max(1, p - 1)), disabled: currentPage === 1, className: "px-3 py-1 text-sm bg-gray-100 rounded disabled:opacity-50", children: "Previous" }), _jsx("button", { onClick: () => setCurrentPage((p) => Math.min(totalPages, p + 1)), disabled: currentPage === totalPages, className: "px-3 py-1 text-sm bg-gray-100 rounded disabled:opacity-50", children: "Next" })] })] }))] }));
});
DataTable.displayName = 'DataTable';
