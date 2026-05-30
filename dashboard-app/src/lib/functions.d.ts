import { BusinessData } from '@/types';
export interface FunctionRegistryContext {
    data: Record<string, unknown>;
    businessData?: BusinessData;
}
export declare const functionRegistry: {
    evaluate: (fn: string, context: FunctionRegistryContext) => any;
    format: (fn: string, context: FunctionRegistryContext) => any;
    transform: (data: unknown) => unknown;
};
export declare const resolveDataPath: <T = unknown>(path: string, businessData: BusinessData | undefined) => T | undefined;
export declare const interpolateTemplate: (template: string, data: Record<string, unknown>) => string;
