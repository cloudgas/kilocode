import React, { useMemo } from 'react'
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { ChartConfig, BusinessData } from '@/types'
import { functionRegistry, resolveDataPath, interpolateTemplate } from '@/lib/functions'

const DEFAULT_COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899']

export interface ChartPieProps {
  config: ChartConfig
  businessData?: BusinessData
}

export const ChartPie = React.memo<ChartPieProps>(({ config, businessData }) => {
  const {
    title,
    dataPath,
    data = [],
    colors = DEFAULT_COLORS,
    visible
  } = config

  const isVisible = useMemo(() => {
    if (!visible) return true
    return functionRegistry.evaluate(visible, { data: { data }, businessData })
  }, [visible, data, businessData])

  const chartData = useMemo(() => {
    if (dataPath) {
      const resolved = resolveDataPath<Array<Record<string, unknown>>>(dataPath, businessData)
      return resolved || []
    }
    return data
  }, [dataPath, data, businessData])

  const interpolatedTitle = useMemo(() => {
    if (!title) return null
    return interpolateTemplate(title, businessData || {})
  }, [title, businessData])

  if (!isVisible) return null

  if (!chartData || chartData.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-4 border border-gray-200">
        {interpolatedTitle && <h3 className="text-lg font-medium mb-4">{interpolatedTitle}</h3>}
        <div className="flex items-center justify-center h-64 text-gray-500">No data available</div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow p-4 border border-gray-200">
      {interpolatedTitle && <h3 className="text-lg font-medium mb-4">{interpolatedTitle}</h3>}
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={2}
              dataKey="value"
              label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
            >
              {chartData.map((_, index) => (
                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{ backgroundColor: 'white', border: '1px solid #e5e7eb' }}
              labelStyle={{ color: '#374151' }}
            />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
})

ChartPie.displayName = 'ChartPie'