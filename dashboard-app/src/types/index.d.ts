export interface ComponentConfig {
    type: 'kpi' | 'bar-chart' | 'line-chart' | 'pie-chart' | 'table' | 'form' | 'modal' | 'button';
    id: string;
    title?: string;
    dataPath?: string;
    visible?: string;
    formatter?: string;
    className?: string;
}
export interface KpiConfig extends ComponentConfig {
    type: 'kpi';
    label: string;
    value: string | number;
    prefix?: string;
    suffix?: string;
    trend?: {
        value: number;
        label?: string;
        direction?: 'up' | 'down' | 'neutral';
    };
    sparkline?: number[];
    comparison?: {
        value: string | number;
        label: string;
    };
}
export interface ChartConfig extends ComponentConfig {
    type: 'bar-chart' | 'line-chart' | 'pie-chart';
    data: Array<Record<string, unknown>>;
    xAxisKey?: string;
    yAxisKey?: string;
    colors?: string[];
}
export interface TableConfig extends ComponentConfig {
    type: 'table';
    columns: Array<{
        key: string;
        label: string;
        sortable?: boolean;
        filterable?: boolean;
    }>;
    data: Array<Record<string, unknown>>;
    pageSize?: number;
    rowActions?: Array<{
        label: string;
        action: string;
    }>;
}
export interface FormConfig extends ComponentConfig {
    type: 'form';
    fields: Array<{
        name: string;
        label: string;
        type: 'text' | 'number' | 'select' | 'checkbox' | 'date';
        required?: boolean;
        options?: Array<{
            label: string;
            value: string | number;
        }>;
        validation?: string;
    }>;
    submitAction?: string;
    cancelAction?: string;
}
export interface ModalConfig extends ComponentConfig {
    type: 'modal';
    trigger?: {
        type: 'button' | 'icon';
        label?: string;
        icon?: string;
    };
    body?: string;
    footerActions?: Array<{
        label: string;
        action: string;
        variant?: 'primary' | 'secondary' | 'danger';
    }>;
}
export interface ButtonConfig extends ComponentConfig {
    type: 'button';
    label: string;
    variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'link';
    size?: 'sm' | 'md' | 'lg';
    loading?: boolean;
    icon?: string;
    disabled?: boolean;
    onClick?: string;
}
export interface Business {
    id: string;
    name: string;
    logo?: string;
    description?: string;
}
export type BusinessData = Record<string, unknown>;
export interface DataSourceMapping {
    endpoint: string;
    method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
    params?: Record<string, string>;
    body?: unknown;
    headers?: Record<string, string>;
    dataPath?: string;
    transform?: string;
    refreshInterval?: number;
    timeout?: number;
}
export interface MasterConfig {
    businesses: Business[];
    defaultBusinessId: string;
    apiDefaults: {
        baseUrl: string;
        timeout?: number;
    };
}
export interface BusinessDataState {
    data: Record<string, unknown>;
    loading: Record<string, boolean>;
    errors: Record<string, string | null>;
    lastFetched: Record<string, number>;
}
