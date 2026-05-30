import { useEffect, useCallback } from 'react';
import { useStore } from '@/store';
export const useBusinessData = (businessId, options) => {
    const { endpoints, autoFetch = true } = options;
    const storeData = useStore(state => state.businessData);
    const fetchEndpoint = useStore(state => state.fetchEndpoint);
    const invalidateCache = useStore(state => state.invalidateCache);
    const fetchData = useCallback(async () => {
        for (const { key, config } of endpoints) {
            await fetchEndpoint(key, config);
        }
    }, [endpoints, fetchEndpoint]);
    const invalidateCacheCallback = useCallback((endpointKey) => {
        invalidateCache(endpointKey);
    }, [invalidateCache]);
    useEffect(() => {
        if (autoFetch && businessId) {
            fetchData();
        }
    }, [autoFetch, businessId, fetchData]);
    useEffect(() => {
        if (!autoFetch || !businessId)
            return;
        const intervals = {};
        for (const { key, config } of endpoints) {
            if (config.refreshInterval && config.refreshInterval > 0) {
                intervals[key] = setInterval(() => {
                    fetchEndpoint(key, config);
                }, config.refreshInterval);
            }
        }
        return () => {
            Object.values(intervals).forEach(clearInterval);
        };
    }, [autoFetch, businessId, endpoints, fetchEndpoint]);
    return {
        data: storeData.data,
        loading: storeData.loading,
        errors: storeData.errors,
        refetch: fetchData,
        invalidateCache: invalidateCacheCallback
    };
};
