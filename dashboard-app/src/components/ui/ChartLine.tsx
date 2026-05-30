import React, { useMemo } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { ChartConfig, BusinessData } from '@/types'
import { functionRegistry, resolveDataPath, interpolateTemplate } from '@/lib/functions'

export interface ChartLineProps {
  config: ChartConfig
  businessData?: BusinessData
}

export const ChartLine = React.memo<ChartLineProps>(({ config, businessData }) => {
  const {
    title,
    dataPath,
    data = [],
    xAxisKey = 'name',
    yAxisKey = 'value',
    colors = ['#3b82f6'],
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
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey={xAxisKey} stroke="#6b7280" fontSize={12} />
            <YAxis stroke="#6b7280" fontSize={12} />
            <Tooltip
              contentStyle={{ backgroundColor: 'white', border: '1px solid #e5e7eb' }}
              labelStyle={{ color: '#374151' }}
            />
            <Line
              type="monotone"
              dataKey={yAxisKey}
              stroke={colors[0]}
              strokeWidth={2}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
})

ChartLine.displayName = 'ChartLine'