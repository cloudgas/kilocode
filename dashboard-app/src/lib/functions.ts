import { BusinessData } from '@/types'

export interface FunctionRegistryContext {
  data: Record<string, unknown>
  businessData?: BusinessData
}

export const functionRegistry = {
  evaluate: (fn: string, context: FunctionRegistryContext) => {
    try {
      const fnFn = new Function('data', 'businessData', 'return ' + fn)
      return fnFn(context.data, context.businessData)
    } catch {
      return false
    }
  },
  format: (fn: string, context: FunctionRegistryContext) => {
    try {
      const fnFn = new Function('value', 'data', 'businessData', 'return ' + fn)
      return fnFn(context.data.value, context.data, context.businessData)
    } catch {
      return context.data.value
    }
  },
  transform: (data: unknown) => data
}

export const resolveDataPath = <T = unknown>(path: string, businessData: BusinessData | undefined): T | undefined => {
  if (!path || !businessData) return undefined
  const keys = path.split('.')
  let result: unknown = businessData
  for (const key of keys) {
    if (result && typeof result === 'object' && key in result) {
      result = (result as Record<string, unknown>)[key]
    } else {
      return undefined
    }
  }
  return result as T
}

export const interpolateTemplate = (template: string, data: Record<string, unknown>): string => {
  if (!template) return ''
  return template.replace(/\{\{([^}]+)\}\}/g, (_, key) => {
    const value = key.split('.').reduce((obj: unknown, k: string) => {
      if (obj && typeof obj === 'object' && k in obj) {
        return (obj as Record<string, unknown>)[k]
      }
      return undefined
    }, data)
    return value !== undefined ? String(value) : ''
  })
}