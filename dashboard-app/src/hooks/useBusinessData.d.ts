import { DataSourceMapping } from '@/types';
interface UseBusinessDataOptions {
    endpoints: Array<{
        key: string;
        config: DataSourceMapping;
    }>;
    autoFetch?: boolean;
}
interface UseBusinessDataReturn {
    data: Record<string, unknown>;
    loading: Record<string, boolean>;
    errors: Record<string, string | null>;
    refetch: () => void;
    invalidateCache: (endpointKey?: string) => void;
}
export declare const useBusinessData: (businessId: string, options: UseBusinessDataOptions) => UseBusinessDataReturn;
export {};
