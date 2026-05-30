import React, { useMemo, useCallback } from 'react'
import { ButtonConfig, BusinessData } from '@/types'
import { functionRegistry, interpolateTemplate } from '@/lib/functions'

export interface DashboardButtonProps {
  config: ButtonConfig
  businessData?: BusinessData
}

const variantClasses = {
  primary: 'bg-blue-600 hover:bg-blue-700 text-white',
  secondary: 'bg-gray-200 hover:bg-gray-300 text-gray-800',
  outline: 'bg-white border border-gray-300 hover:bg-gray-50 text-gray-700',
  danger: 'bg-red-600 hover:bg-red-700 text-white',
  link: 'bg-transparent hover:underline text-blue-600 p-0'
}

const sizeClasses = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-base',
  lg: 'px-6 py-3 text-lg'
}

export const DashboardButton = React.memo<DashboardButtonProps>(({ config, businessData }) => {
  const {
    label,
    variant = 'primary',
    size = 'md',
    loading = false,
    icon,
    disabled = false,
    onClick,
    visible,
    className
  } = config

  const isVisible = useMemo(() => {
    if (!visible) return true
    return functionRegistry.evaluate(visible, { data: {}, businessData })
  }, [visible, businessData])

  const handleClick = useCallback(() => {
    if (onClick && !loading && !disabled) {
      functionRegistry.evaluate(onClick, { data: {}, businessData })
    }
  }, [onClick, loading, disabled, businessData])

  const interpolatedLabel = useMemo(() => {
    if (!label) return ''
    return interpolateTemplate(label, businessData || {})
  }, [label, businessData])

  const combinedClassName = useMemo(() => {
    const base = `inline-flex items-center justify-center font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors ${variantClasses[variant]} ${sizeClasses[size]}`
    return className ? `${base} ${className}` : base
  }, [variant, size, className])

  const renderIcon = () => {
    if (!icon) return null
    return <span className="mr-2">{icon}</span>
  }

  if (!isVisible) return null

  return (
    <button
      onClick={handleClick}
      disabled={disabled || loading}
      className={combinedClassName}
    >
      {loading ? (
        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      ) : renderIcon()}
      {interpolatedLabel}
    </button>
  )
})

DashboardButton.displayName = 'DashboardButton'