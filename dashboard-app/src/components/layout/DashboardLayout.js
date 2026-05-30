import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useDashboardStore } from '@/store/dashboardStore';
import Sidebar from './Sidebar';
import Header from './Header';
const DashboardLayout = ({ children }) => {
    const { layout, uiState } = useDashboardStore();
    const { sidebarCollapsed, themeMode } = uiState;
    const { config, header, sidebar, breakpoints } = layout;
    // Determine container class based on layout config
    const containerClass = `
    min-h-screen
    bg-${themeMode}-50
    transition-colors
    duration-200
    ${config.container?.className ?? ''}
  `;
    // Determine main content class based on sidebar state and layout
    const mainClass = `
    flex-1
    ${sidebarCollapsed ? `ml-[${sidebar.collapsedWidth}px]` : `ml-[${sidebar.width}px]`}
    transition-all
    duration-200
    p-6
    ${config.mainContent?.className ?? ''}
  `;
    return (_jsxs("div", { className: containerClass, children: [_jsx(Header, { headerConfig: header, layoutConfig: layout }), _jsxs("div", { className: "flex min-h-[calc(100vh-{$header.height}px)]", children: [_jsx(Sidebar, { sidebarConfig: sidebar, layoutConfig: layout, uiState: { sidebarCollapsed, themeMode } }), _jsx("main", { className: mainClass, children: children })] })] }));
};
export default DashboardLayout;
