import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useDashboardStore } from '@/store/dashboardStore';
const Sidebar = ({ sidebarConfig, layoutConfig, uiState }) => {
    const { navigation, currentScreenId } = useDashboardStore();
    const { sidebarCollapsed, themeMode } = uiState;
    const { width, collapsedWidth, position, showLogo } = sidebarConfig;
    const { breakpoints } = layoutConfig;
    const sidebarClass = `
    flex-shrink-0
    transition-all
    duration-200
    bg-${themeMode}-100
    border-${themeMode}-200
    ${position === 'right' ? 'border-l' : 'border-r'}
    w-[${sidebarCollapsed ? collapsedWidth : width}px]
    ${sidebarCollapsed ? `max-w-[${collapsedWidth}px]` : `min-w-[${width}px]`}
    overflow-hidden
  `;
    const isActive = (item) => {
        if (!item.screenId)
            return false;
        return item.screenId === currentScreenId;
    };
    return (_jsxs("aside", { className: sidebarClass, children: [showLogo && (_jsx("div", { className: "flex items-center p-4", children: _jsx("img", { src: "/logo.png", alt: "Logo", className: "h-8 w-auto" }) })), _jsx("nav", { className: "mt-4 space-y-2", children: navigation.map((item) => (_jsx("div", { className: "group", children: item.children ? (_jsxs(_Fragment, { children: [_jsxs("button", { onClick: () => { }, className: `flex w-items-center p-3 text-left rounded-lg hover:bg-${themeMode}-100 transition-colors duration-200 ${isActive(item) ? `bg-${themeMode}-200` : ''}`, children: [item.icon && (_jsx("div", { className: "flex-shrink-0 h-5 w-5" })), _jsx("span", { className: `ml-3 ${sidebarCollapsed ? 'hidden' : 'block'}`, children: item.label }), _jsx("span", { className: `ml-auto transition-transform duration-200 ${sidebarCollapsed ? 'hidden' : 'block'}` })] }), _jsx("div", { className: "ml-4 space-y-1", children: item.children?.map((child) => (_jsx("div", { className: "pl-2", children: _jsxs("button", { onClick: () => { }, className: `flex w-items-center p-2 text-sm rounded hover:bg-${themeMode}-100 ${isActive(child) ? `bg-${themeMode}-200` : ''}`, children: [child.icon && (_jsx("div", { className: "flex-shrink-0 h-4 w-4" })), _jsx("span", { className: `ml-2 ${sidebarCollapsed ? 'hidden' : 'block'}`, children: child.label })] }) }, child.id))) })] })) : (_jsxs("button", { onClick: () => { }, className: `flex w-items-center p-3 text-left rounded-lg hover:bg-${themeMode}-100 transition-colors duration-200 ${isActive(item) ? `bg-${themeMode}-200` : ''}`, children: [item.icon && (_jsx("div", { className: "flex-shrink-0 h-5 w-5" })), _jsx("span", { className: `ml-3 ${sidebarCollapsed ? 'hidden' : 'block'}`, children: item.label })] })) }, item.id || item.screenId || item.label))) })] }));
};
export default Sidebar;
