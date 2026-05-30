import { functionRegistry, resolveDataPath } from '@/lib/functions';
const defaultTimeout = 30000;
export class ApiService {
    constructor(config) {
        Object.defineProperty(this, "baseUrl", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        Object.defineProperty(this, "timeout", {
            enumerable: true,
            configurable: true,
            writable: true,
            value: void 0
        });
        this.baseUrl = config.masterConfig.apiDefaults.baseUrl;
        this.timeout = config.timeout ?? config.masterConfig.apiDefaults.timeout ?? defaultTimeout;
    }
    buildUrl(businessId, endpoint) {
        if (endpoint.startsWith('http://') || endpoint.startsWith('https://')) {
            return endpoint;
        }
        return `${this.baseUrl}/business/${businessId}/${endpoint}`;
    }
    async makeRequest(url, method, params, body, headers) {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), this.timeout);
        try {
            const searchParams = params ? new URLSearchParams(params).toString() : '';
            const fullUrl = searchParams ? `${url}?${searchParams}` : url;
            const response = await fetch(fullUrl, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                    ...headers
                },
                body: body ? JSON.stringify(body) : undefined,
                signal: controller.signal
            });
            clearTimeout(timeoutId);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return await response.json();
        }
        catch (error) {
            clearTimeout(timeoutId);
            if (error instanceof Error && error.name === 'AbortError') {
                throw new Error('Request timeout');
            }
            throw error;
        }
    }
    async fetchBusinessData(businessId, endpoint, config) {
        const url = this.buildUrl(businessId, endpoint);
        const method = config?.method ?? 'GET';
        const rawData = await this.makeRequest(url, method, config?.params, config?.body, config?.headers);
        let data = rawData;
        if (config?.transform && typeof config.transform === 'string') {
            const transformFn = functionRegistry[config.transform];
            if (typeof transformFn === 'function') {
                data = transformFn(rawData, { data: rawData, businessData: undefined });
            }
        }
        if (config?.dataPath) {
            const extracted = resolveDataPath(config.dataPath, rawData);
            if (extracted !== undefined) {
                data = extracted;
            }
        }
        return data;
    }
}
export const createApiService = (masterConfig) => {
    return new ApiService({ masterConfig });
};
