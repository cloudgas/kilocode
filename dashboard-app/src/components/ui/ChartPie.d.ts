import React from 'react';
import { ChartConfig, BusinessData } from '@/types';
export interface ChartPieProps {
    config: ChartConfig;
    businessData?: BusinessData;
}
export declare const ChartPie: React.NamedExoticComponent<ChartPieProps>;
