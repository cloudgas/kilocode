import React, { useMemo } from 'react'
import { KpiConfig, BusinessData } from '@/types'
import { functionRegistry, resolveDataPath, interpolateTemplate } from '@/lib/functions'

export interface KpiCardProps {
  config: KpiConfig
  businessData?: BusinessData
}

const TrendIcon: React.FC<{ direction: 'up' | 'down' | 'neutral' }> = ({ direction }) => {
  if (direction === 'up') return <span className="text-green-500">↗</span>
  if (direction === 'down') return <span className="text-red-500">↘</span>
  return <span className="text-gray-500">→</span>
}

export const KpiCard = React.memo<KpiCardProps>(({ config, businessData }) => {
  const {
    label,
    value,
    prefix = '',
    suffix = '',
    trend,
    sparkline,
    comparison,
    visible,
    formatter,
    title
  } = config

  const isVisible = useMemo(() => {
    if (!visible) return true
    return functionRegistry.evaluate(visible, { data: { value, label }, businessData })
  }, [visible, value, label, businessData])

  const resolvedValue = useMemo(() => {
    if (formatter) {
      return functionRegistry.format(formatter, { data: { value, label }, businessData })
    }
    return value
  }, [formatter, value, label, businessData])

  const interpolatedTitle = useMemo(() => {
    if (!title) return label
    return interpolateTemplate(title, businessData || {})
  }, [title, label, businessData])

  const interpolatedLabel = useMemo(() => {
    return interpolateTemplate(label, businessData || {})
  }, [label, businessData])

  const displayValue = useMemo(() => {
    const val = resolvedValue ?? ''
    return `${prefix}${val}${suffix}`
  }, [prefix, resolvedValue, suffix])

  if (!isVisible) return null

  return (
    <div className="bg-white rounded-lg shadow p-4 border border-gray-200">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-sm font-medium text-gray-500">{interpolatedLabel}</h3>
        {trend && (
          <div className="flex items-center text-xs">
            <TrendIcon direction={trend.direction || (trend.value >= 0 ? 'up' : 'down')} />
            <span className="ml-1">{trend.label || `${Math.abs(trend.value)}%`}</span>
          </div>
        )}
      </div>
      <div className="text-2xl font-bold text-gray-900">{displayValue}</div>
      {sparkline && sparkline.length > 0 && (
        <div className="mt-3 h-8 flex items-end space-x-0.5">
          {sparkline.map((v, i) => (
            <div
              key={i}
              className="bg-blue-500 flex-1"
              style={{ height: `${Math.max(10, (v / Math.max(...sparkline)) * 100)}%` }}
            />
          ))}
        </div>
      )}
      {comparison && (
        <div className="mt-2 text-xs text-gray-500">
          {comparison.label}: <span className="font-medium">{comparison.value}</span>
        </div>
      )}
    </div>
  )
})

KpiCard.displayName = 'KpiCard'