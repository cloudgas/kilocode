import { create } from 'zustand';
import { ApiService } from '@/lib/api';
export const useStore = create((set, get) => ({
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
    setMasterConfig: (config) => {
        const apiService = new ApiService({ masterConfig: config });
        set({
            masterConfig: config,
            availableBusinesses: config.businesses,
            businessId: config.defaultBusinessId || (config.businesses[0]?.id ?? ''),
            apiService
        });
    },
    switchBusiness: (businessId) => {
        set({ businessId });
    },
    fetchEndpoint: async (endpointKey, config) => {
        const { businessId, apiService, businessData } = get();
        if (!businessId || !apiService) {
            set({
                businessData: {
                    ...businessData,
                    errors: { ...businessData.errors, [endpointKey]: 'No business selected or API service not configured' }
                }
            });
            return;
        }
        set({
            businessData: {
                ...businessData,
                loading: { ...businessData.loading, [endpointKey]: true },
                errors: { ...businessData.errors, [endpointKey]: null }
            }
        });
        try {
            const data = await apiService.fetchBusinessData(businessId, config.endpoint, config);
            set({
                businessData: {
                    ...businessData,
                    data: { ...businessData.data, [endpointKey]: data },
                    loading: { ...businessData.loading, [endpointKey]: false },
                    errors: { ...businessData.errors, [endpointKey]: null },
                    lastFetched: { ...businessData.lastFetched, [endpointKey]: Date.now() }
                }
            });
        }
        catch (error) {
            set({
                businessData: {
                    ...businessData,
                    loading: { ...businessData.loading, [endpointKey]: false },
                    errors: { ...businessData.errors, [endpointKey]: error instanceof Error ? error.message : 'Unknown error' }
                }
            });
        }
    },
    invalidateCache: (endpointKey) => {
        const { businessData } = get();
        if (endpointKey) {
            const { [endpointKey]: _, ...rest } = businessData.data;
            const { [endpointKey]: __, ...loadingRest } = businessData.loading;
            const { [endpointKey]: ___, ...errorsRest } = businessData.errors;
            const { [endpointKey]: ____, ...lastFetchedRest } = businessData.lastFetched;
            set({
                businessData: {
                    ...businessData,
                    data: rest,
                    loading: loadingRest,
                    errors: errorsRest,
                    lastFetched: lastFetchedRest
                }
            });
        }
        else {
            set({
                businessData: {
                    data: {},
                    loading: {},
                    errors: {},
                    lastFetched: {}
                }
            });
        }
    }
}));
export default useStore;
