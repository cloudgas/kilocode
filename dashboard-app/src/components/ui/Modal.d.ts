import React from 'react';
import { ModalConfig, BusinessData } from '@/types';
export interface ModalProps {
    config: ModalConfig;
    businessData?: BusinessData;
}
export declare const Modal: React.NamedExoticComponent<ModalProps>;
