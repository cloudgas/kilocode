import React from 'react';
import { TableConfig, BusinessData } from '@/types';
export interface DataTableProps {
    config: TableConfig;
    businessData?: BusinessData;
}
export declare const DataTable: React.NamedExoticComponent<DataTableProps>;
