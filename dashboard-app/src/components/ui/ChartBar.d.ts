import React from 'react';
import { ChartConfig, BusinessData } from '@/types';
export interface ChartBarProps {
    config: ChartConfig;
    businessData?: BusinessData;
}
export declare const ChartBar: React.NamedExoticComponent<ChartBarProps>;
