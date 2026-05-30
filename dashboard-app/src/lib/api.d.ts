import { DataSourceMapping, MasterConfig } from '@/types';
export interface ApiConfig {
    masterConfig: MasterConfig;
    timeout?: number;
}
export declare class ApiService {
    private baseUrl;
    private timeout;
    constructor(config: ApiConfig);
    private buildUrl;
    private makeRequest;
    fetchBusinessData(businessId: string, endpoint: string, config?: DataSourceMapping): Promise<unknown>;
}
export declare const createApiService: (masterConfig: MasterConfig) => ApiService;
