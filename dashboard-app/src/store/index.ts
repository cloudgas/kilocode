import { create } from 'zustand'
import { Business, BusinessDataState, DataSourceMapping, MasterConfig } from '@/types'
import { ApiService } from '@/lib/api'

interface BusinessStore {
  businessId: string
  businessData: BusinessDataState
  availableBusinesses: Business[]
  masterConfig: MasterConfig | null
  apiService: ApiService | null
  switchBusiness: (businessId: string) => void
  setMasterConfig: (config: MasterConfig) => void
  fetchEndpoint: (endpointKey: string, config: DataSourceMapping) => Promise<void>
  invalidateCache: (endpointKey?: string) => void
}

export const useStore = create<BusinessStore>((set, get) => ({
  businessId: '',
  businessData: {
    data: {},
    loading: {},
    errors: {},
    lastFetched: {}
  },
  availableBusinesses: [],
  masterConfig: null,
  apiService: null,

  setMasterConfig: (config: MasterConfig) => {
    const apiService = new ApiService({ masterConfig: config })
    set({
      masterConfig: config,
      availableBusinesses: config.businesses,
      businessId: config.defaultBusinessId || (config.businesses[0]?.id ?? ''),
      apiService
    })
  },

  switchBusiness: (businessId: string) => {
    set({ businessId })
  },

  fetchEndpoint: async (endpointKey: string, config: DataSourceMapping) => {
    const { businessId, apiService, businessData } = get()
    
    if (!businessId || !apiService) {
      set({
        businessData: {
          ...businessData,
          errors: { ...businessData.errors, [endpointKey]: 'No business selected or API service not configured' }
        }
      })
      return
    }

    set({
      businessData: {
        ...businessData,
        loading: { ...businessData.loading, [endpointKey]: true },
        errors: { ...businessData.errors, [endpointKey]: null }
      }
    })

    try {
      const data = await apiService.fetchBusinessData(businessId, config.endpoint, config)
      set({
        businessData: {
          ...businessData,
          data: { ...businessData.data, [endpointKey]: data },
          loading: { ...businessData.loading, [endpointKey]: false },
          errors: { ...businessData.errors, [endpointKey]: null },
          lastFetched: { ...businessData.lastFetched, [endpointKey]: Date.now() }
        }
      })
    } catch (error) {
      set({
        businessData: {
          ...businessData,
          loading: { ...businessData.loading, [endpointKey]: false },
          errors: { ...businessData.errors, [endpointKey]: error instanceof Error ? error.message : 'Unknown error' }
        }
      })
    }
  },

  invalidateCache: (endpointKey?: string) => {
    const { businessData } = get()
    if (endpointKey) {
      const { [endpointKey]: _, ...rest } = businessData.data
      const { [endpointKey]: __, ...loadingRest } = businessData.loading
      const { [endpointKey]: ___, ...errorsRest } = businessData.errors
      const { [endpointKey]: ____, ...lastFetchedRest } = businessData.lastFetched
      set({
        businessData: {
          ...businessData,
          data: rest,
          loading: loadingRest,
          errors: errorsRest,
          lastFetched: lastFetchedRest
        }
      })
    } else {
      set({
        businessData: {
          data: {},
          loading: {},
          errors: {},
          lastFetched: {}
        }
      })
    }
  }
}))

export default useStore