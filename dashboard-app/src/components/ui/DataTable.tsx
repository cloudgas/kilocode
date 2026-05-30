import React, { useMemo, useState, useCallback } from 'react'
import { TableConfig, BusinessData } from '@/types'
import { functionRegistry, resolveDataPath, interpolateTemplate } from '@/lib/functions'

export interface DataTableProps {
  config: TableConfig
  businessData?: BusinessData
}

export const DataTable = React.memo<DataTableProps>(({ config, businessData }) => {
  const {
    title,
    dataPath,
    columns = [],
    data = [],
    pageSize = 10,
    rowActions,
    visible
  } = config

  const [sortConfig, setSortConfig] = useState<{ key: string; direction: 'asc' | 'desc' } | null>(null)
  const [filterValues, setFilterValues] = useState<Record<string, string>>({})
  const [currentPage, setCurrentPage] = useState(1)

  const isVisible = useMemo(() => {
    if (!visible) return true
    return functionRegistry.evaluate(visible, { data: { data }, businessData })
  }, [visible, data, businessData])

  const tableData = useMemo(() => {
    if (dataPath) {
      const resolved = resolveDataPath<Array<Record<string, unknown>>>(dataPath, businessData)
      return resolved || []
    }
    return data
  }, [dataPath, data, businessData])

  const filteredData = useMemo(() => {
    if (!tableData || tableData.length === 0) return []
    return tableData.filter((row) => {
      for (const [key, filterValue] of Object.entries(filterValues)) {
        if (filterValue && String(row[key] ?? '').toLowerCase().includes(filterValue.toLowerCase())) {
          continue
        } else if (filterValue) {
          return false
        }
      }
      return true
    })
  }, [tableData, filterValues])

  const sortedData = useMemo(() => {
    if (!filteredData || filteredData.length === 0) return []
    if (!sortConfig) return filteredData

    return [...filteredData].sort((a, b) => {
      const aVal = a[sortConfig.key]
      const bVal = b[sortConfig.key]
      if (aVal == null) return 1
      if (bVal == null) return -1
      const comparison = aVal < bVal ? -1 : aVal > bVal ? 1 : 0
      return sortConfig.direction === 'asc' ? comparison : -comparison
    })
  }, [filteredData, sortConfig])

  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * pageSize
    return sortedData.slice(start, start + pageSize)
  }, [sortedData, currentPage, pageSize])

  const totalPages = Math.ceil(sortedData.length / pageSize) || 1

  const handleSort = useCallback((key: string) => {
    setSortConfig((prev) => {
      if (!prev || prev.key !== key) {
        return { key, direction: 'asc' }
      }
      return { key, direction: prev.direction === 'asc' ? 'desc' : 'asc' }
    })
  }, [])

  const handleFilterChange = useCallback((key: string, value: string) => {
    setFilterValues((prev) => ({ ...prev, [key]: value }))
    setCurrentPage(1)
  }, [])

  const interpolatedTitle = useMemo(() => {
    if (!title) return null
    return interpolateTemplate(title, businessData || {})
  }, [title, businessData])

  if (!isVisible) return null

  if (!columns || columns.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-4 border border-gray-200">
        {interpolatedTitle && <h3 className="text-lg font-medium mb-4">{interpolatedTitle}</h3>}
        <div className="text-gray-500">No columns configured</div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow p-4 border border-gray-200">
      {interpolatedTitle && <h3 className="text-lg font-medium mb-4">{interpolatedTitle}</h3>}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  <div className="flex items-center space-x-1">
                    <span>{interpolateTemplate(col.label, businessData || {})}</span>
                    {col.sortable && (
                      <button
                        onClick={() => handleSort(col.key)}
                        className="hover:text-gray-700"
                      >
                        {sortConfig?.key === col.key ? (sortConfig.direction === 'asc' ? '↑' : '↓') : '↕'}
                      </button>
                    )}
                  </div>
                  {col.filterable && (
                    <input
                      type="text"
                      placeholder={`Filter ${col.label}`}
                      value={filterValues[col.key] || ''}
                      onChange={(e) => handleFilterChange(col.key, e.target.value)}
                      className="mt-1 block w-full text-xs border-gray-300 rounded"
                    />
                  )}
                </th>
              ))}
              {rowActions && rowActions.length > 0 && (
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              )}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {paginatedData.length === 0 ? (
              <tr>
                <td colSpan={columns.length + (rowActions ? 1 : 0)} className="text-center py-4 text-gray-500">
                  No data available
                </td>
              </tr>
            ) : (
              paginatedData.map((row, i) => (
                <tr key={i}>
                  {columns.map((col) => (
                    <td key={col.key} className="px-4 py-2 text-sm text-gray-900">
                      {String(row[col.key] ?? '-')}
                    </td>
                  ))}
                  {rowActions && rowActions.length > 0 && (
                    <td className="px-4 py-2 text-sm">
                      <div className="flex space-x-2">
                        {rowActions.map((action, idx) => (
                          <button
                            key={idx}
                            onClick={() => functionRegistry.evaluate(action.action, { data: row, businessData })}
                            className="text-xs px-2 py-1 bg-gray-100 hover:bg-gray-200 rounded"
                          >
                            {interpolateTemplate(action.label, { ...businessData, ...row } as Record<string, unknown>)}
                          </button>
                        ))}
                      </div>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      {totalPages > 1 && (
        <div className="mt-4 flex justify-between items-center">
          <div className="text-sm text-gray-500">
            Page {currentPage} of {totalPages}
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 text-sm bg-gray-100 rounded disabled:opacity-50"
            >
              Previous
            </button>
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="px-3 py-1 text-sm bg-gray-100 rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  )
})

DataTable.displayName = 'DataTable'