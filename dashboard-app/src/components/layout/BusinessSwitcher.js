import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useState, useRef, useEffect, useMemo } from 'react';
import { useStore } from '@/store';
export const BusinessSwitcher = React.memo(({ className = '' }) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);
    const businessId = useStore(state => state.businessId);
    const availableBusinesses = useStore(state => state.availableBusinesses);
    const switchBusiness = useStore(state => state.switchBusiness);
    const currentBusiness = useMemo(() => {
        return availableBusinesses.find(b => b.id === businessId);
    }, [availableBusinesses, businessId]);
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);
    const handleSelect = (id) => {
        switchBusiness(id);
        setIsOpen(false);
    };
    return (_jsxs("div", { className: `relative ${className}`, ref: dropdownRef, children: [_jsxs("button", { onClick: () => setIsOpen(!isOpen), className: "flex items-center space-x-2 px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500", children: [currentBusiness?.logo && (_jsx("img", { src: currentBusiness.logo, alt: currentBusiness.name, className: "w-6 h-6 rounded-full object-cover" })), _jsx("span", { className: "text-sm font-medium text-gray-700", children: currentBusiness?.name || 'Select Business' }), _jsx("svg", { className: `w-4 h-4 text-gray-500 transition-transform ${isOpen ? 'rotate-180' : ''}`, fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: _jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M19 9l-7 7-7-7" }) })] }), isOpen && (_jsx("div", { className: "absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded-md shadow-lg z-10 max-h-60 overflow-y-auto", children: availableBusinesses.map((business) => (_jsxs("button", { onClick: () => handleSelect(business.id), className: `flex items-center w-full px-3 py-2 text-left text-sm hover:bg-gray-100 transition-colors ${business.id === businessId ? 'bg-blue-50 text-blue-700' : 'text-gray-700'}`, children: [business.logo && (_jsx("img", { src: business.logo, alt: business.name, className: "w-5 h-5 rounded-full mr-2 object-cover" })), _jsx("span", { children: business.name })] }, business.id))) }))] }));
});
BusinessSwitcher.displayName = 'BusinessSwitcher';
