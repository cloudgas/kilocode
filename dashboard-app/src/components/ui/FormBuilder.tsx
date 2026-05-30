import React, { useMemo, useState, useCallback } from 'react'
import { FormConfig, BusinessData } from '@/types'
import { functionRegistry, interpolateTemplate } from '@/lib/functions'

export interface FormBuilderProps {
  config: FormConfig
  businessData?: BusinessData
}

export const FormBuilder = React.memo<FormBuilderProps>(({ config, businessData }) => {
  const {
    title,
    fields = [],
    submitAction,
    cancelAction,
    visible
  } = config

  const [formData, setFormData] = useState<Record<string, unknown>>({})
  const [errors, setErrors] = useState<Record<string, string>>({})

  const isVisible = useMemo(() => {
    if (!visible) return true
    return functionRegistry.evaluate(visible, { data: { formData }, businessData })
  }, [visible, formData, businessData])

  const handleFieldChange = useCallback((name: string, value: unknown) => {
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }, [errors])

  const validateField = useCallback((field: FormConfig['fields'][0]) => {
    if (!field.required) return ''
    const value = formData[field.name]
    if (value === undefined || value === null || value === '') {
      return 'This field is required'
    }
    if (field.validation) {
      try {
        const isValid = functionRegistry.evaluate(
          `data.${field.name} ${field.validation}`,
          { data: formData, businessData }
        )
        if (!isValid) return 'Invalid value'
      } catch {
        return 'Invalid value'
      }
    }
    return ''
  }, [formData, businessData])

  const handleSubmit = useCallback(() => {
    const newErrors: Record<string, string> = {}
    fields.forEach((field) => {
      const error = validateField(field)
      if (error) newErrors[field.name] = error
    })
    setErrors(newErrors)
    if (Object.keys(newErrors).length === 0 && submitAction) {
      functionRegistry.evaluate(submitAction, { data: formData, businessData })
    }
  }, [fields, formData, submitAction, businessData, validateField])

  const handleCancel = useCallback(() => {
    if (cancelAction) {
      functionRegistry.evaluate(cancelAction, { data: formData, businessData })
    }
  }, [cancelAction, formData, businessData])

  const interpolatedTitle = useMemo(() => {
    if (!title) return null
    return interpolateTemplate(title, businessData || {})
  }, [title, businessData])

  if (!isVisible) return null

  const renderField = (field: FormConfig['fields'][0]) => {
    const commonProps = {
      id: field.name,
      value: formData[field.name] ?? '',
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
        handleFieldChange(field.name, e.target.value),
      'aria-invalid': !!errors[field.name] as unknown as undefined
    } as React.InputHTMLAttributes<HTMLInputElement> & React.SelectHTMLAttributes<HTMLSelectElement>

    switch (field.type) {
      case 'select':
        return (
          <select {...commonProps} className="w-full border-gray-300 rounded-md px-3 py-2">
            <option value="">Select...</option>
            {field.options?.map((opt) => (
              <option key={String(opt.value)} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        )
      case 'checkbox':
        return (
          <input
            {...commonProps}
            type="checkbox"
            checked={!!formData[field.name]}
            onChange={(e) => handleFieldChange(field.name, e.target.checked)}
            className="h-4 w-4 text-blue-600 rounded"
          />
        )
      case 'number':
        return (
          <input
            {...commonProps}
            type="number"
            className="w-full border-gray-300 rounded-md px-3 py-2"
          />
        )
      case 'date':
        return (
          <input
            {...commonProps}
            type="date"
            className="w-full border-gray-300 rounded-md px-3 py-2"
          />
        )
      default:
        return (
          <input
            {...commonProps}
            type="text"
            className="w-full border-gray-300 rounded-md px-3 py-2"
          />
        )
    }
  }

  return (
    <div className="bg-white rounded-lg shadow p-4 border border-gray-200">
      {interpolatedTitle && <h3 className="text-lg font-medium mb-4">{interpolatedTitle}</h3>}
      <form
        onSubmit={(e) => {
          e.preventDefault()
          handleSubmit()
        }}
        className="space-y-4"
      >
        {fields.map((field) => (
          <div key={field.name} className="space-y-1">
            <label htmlFor={field.name} className="block text-sm font-medium text-gray-700">
              {interpolateTemplate(field.label, businessData || {})}
              {field.required && <span className="text-red-500">*</span>}
            </label>
            {renderField(field)}
            {errors[field.name] && (
              <p className="text-xs text-red-500">{errors[field.name]}</p>
            )}
          </div>
        ))}
        <div className="flex space-x-2 pt-2">
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            Submit
          </button>
          {cancelAction && (
            <button
              type="button"
              onClick={handleCancel}
              className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  )
})

FormBuilder.displayName = 'FormBuilder'