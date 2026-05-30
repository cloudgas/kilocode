import { DataSourceMapping, MasterConfig, BusinessData } from '@/types'
import { functionRegistry, resolveDataPath } from '@/lib/functions'

const defaultTimeout = 30000

export interface ApiConfig {
  masterConfig: MasterConfig
  timeout?: number
}

export class ApiService {
  private baseUrl: string
  private timeout: number

  constructor(config: ApiConfig) {
    this.baseUrl = config.masterConfig.apiDefaults.baseUrl
    this.timeout = config.timeout ?? config.masterConfig.apiDefaults.timeout ?? defaultTimeout
  }

  private buildUrl(businessId: string, endpoint: string): string {
    if (endpoint.startsWith('http://') || endpoint.startsWith('https://')) {
      return endpoint
    }
    return `${this.baseUrl}/business/${businessId}/${endpoint}`
  }

  private async makeRequest(
    url: string,
    method: string,
    params?: Record<string, string>,
    body?: unknown,
    headers?: Record<string, string>
  ): Promise<unknown> {
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), this.timeout)

    try {
      const searchParams = params ? new URLSearchParams(params).toString() : ''
      const fullUrl = searchParams ? `${url}?${searchParams}` : url

      const response = await fetch(fullUrl, {
        method,
        headers: {
          'Content-Type': 'application/json',
          ...headers
        },
        body: body ? JSON.stringify(body) : undefined,
        signal: controller.signal
      })

      clearTimeout(timeoutId)

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      return await response.json()
    } catch (error) {
      clearTimeout(timeoutId)
      if (error instanceof Error && error.name === 'AbortError') {
        throw new Error('Request timeout')
      }
      throw error
    }
  }

  async fetchBusinessData(
    businessId: string,
    endpoint: string,
    config?: DataSourceMapping
  ): Promise<unknown> {
    const url = this.buildUrl(businessId, endpoint)
    const method = config?.method ?? 'GET'
    
    const rawData = await this.makeRequest(
      url,
      method,
      config?.params,
      config?.body,
      config?.headers
    )

    let data = rawData

    if (config?.transform && typeof config.transform === 'string') {
      const transformFn = functionRegistry[config.transform as keyof typeof functionRegistry]
      if (typeof transformFn === 'function') {
        data = (transformFn as (data: unknown, context: { data: unknown; businessData?: unknown }) => unknown)(rawData, { data: rawData, businessData: undefined })
      }
    }

    if (config?.dataPath) {
      const extracted = resolveDataPath(config.dataPath, rawData as BusinessData)
      if (extracted !== undefined) {
        data = extracted
      }
    }

    return data
  }
}

export const createApiService = (masterConfig: MasterConfig) => {
  return new ApiService({ masterConfig })
}