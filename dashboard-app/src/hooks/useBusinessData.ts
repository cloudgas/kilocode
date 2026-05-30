import { useEffect, useCallback } from 'react'
import { useStore } from '@/store'
import { DataSourceMapping } from '@/types'

interface UseBusinessDataOptions {
  endpoints: Array<{ key: string; config: DataSourceMapping }>
  autoFetch?: boolean
}

interface UseBusinessDataReturn {
  data: Record<string, unknown>
  loading: Record<string, boolean>
  errors: Record<string, string | null>
  refetch: () => void
  invalidateCache: (endpointKey?: string) => void
}

export const useBusinessData = (
  businessId: string,
  options: UseBusinessDataOptions
): UseBusinessDataReturn => {
  const { endpoints, autoFetch = true } = options
  
  const storeData = useStore(state => state.businessData)
  const fetchEndpoint = useStore(state => state.fetchEndpoint)
  const invalidateCache = useStore(state => state.invalidateCache)

  const fetchData = useCallback(async () => {
    for (const { key, config } of endpoints) {
      await fetchEndpoint(key, config)
    }
  }, [endpoints, fetchEndpoint])

  const invalidateCacheCallback = useCallback((endpointKey?: string) => {
    invalidateCache(endpointKey)
  }, [invalidateCache])

  useEffect(() => {
    if (autoFetch && businessId) {
      fetchData()
    }
  }, [autoFetch, businessId, fetchData])

  useEffect(() => {
    if (!autoFetch || !businessId) return

    const intervals: Record<string, ReturnType<typeof setInterval>> = {}

    for (const { key, config } of endpoints) {
      if (config.refreshInterval && config.refreshInterval > 0) {
        intervals[key] = setInterval(() => {
          fetchEndpoint(key, config)
        }, config.refreshInterval)
      }
    }

    return () => {
      Object.values(intervals).forEach(clearInterval)
    }
  }, [autoFetch, businessId, endpoints, fetchEndpoint])

  return {
    data: storeData.data,
    loading: storeData.loading,
    errors: storeData.errors,
    refetch: fetchData,
    invalidateCache: invalidateCacheCallback
  }
}