import { Business, BusinessDataState, DataSourceMapping, MasterConfig } from '@/types';
import { ApiService } from '@/lib/api';
interface BusinessStore {
    businessId: string;
    businessData: BusinessDataState;
    availableBusinesses: Business[];
    masterConfig: MasterConfig | null;
    apiService: ApiService | null;
    switchBusiness: (businessId: string) => void;
    setMasterConfig: (config: MasterConfig) => void;
    fetchEndpoint: (endpointKey: string, config: DataSourceMapping) => Promise<void>;
    invalidateCache: (endpointKey?: string) => void;
}
export declare const useStore: import("zustand").UseBoundStore<import("zustand").StoreApi<BusinessStore>>;
export default useStore;
