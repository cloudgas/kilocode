import React from 'react';
import { ChartConfig, BusinessData } from '@/types';
export interface ChartLineProps {
    config: ChartConfig;
    businessData?: BusinessData;
}
export declare const ChartLine: React.NamedExoticComponent<ChartLineProps>;
