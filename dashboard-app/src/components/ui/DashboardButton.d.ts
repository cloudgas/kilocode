import React from 'react';
import { ButtonConfig, BusinessData } from '@/types';
export interface DashboardButtonProps {
    config: ButtonConfig;
    businessData?: BusinessData;
}
export declare const DashboardButton: React.NamedExoticComponent<DashboardButtonProps>;
