import React from 'react';
import { KpiConfig, BusinessData } from '@/types';
export interface KpiCardProps {
    config: KpiConfig;
    businessData?: BusinessData;
}
export declare const KpiCard: React.NamedExoticComponent<KpiCardProps>;
