import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useDashboardStore } from '@/store/dashboardStore';
import BusinessSwitcher from '@/components/layout/BusinessSwitcher';
const Header = ({ headerConfig, layoutConfig }) => {
    const { businesses, currentBusinessId, setCurrentBusinessId, themeMode, setThemeMode } = useDashboardStore();
    const { height, showBusinessSwitcher, showThemeToggle, showNotifications, showUserProfile } = headerConfig;
    const handleThemeToggle = () => {
        setThemeMode(themeMode === 'light' ? 'dark' : 'light');
    };
    return (_jsx("header", { className: `fixed top-0 left-0 right-0 z-50 h-[${height}px] bg-${themeMode}-100 border-b border-${themeMode}-200`, children: _jsxs("div", { className: `flex h-[${height}px] items-center justify-between px-4`, children: [showBusinessSwitcher && businesses.length > 1 && (_jsx(BusinessSwitcher, { businesses: businesses, currentBusinessId: currentBusinessId, onBusinessChange: setCurrentBusinessId })), _jsx("div", { className: "flex-1 flex items-center justify-center", children: _jsx("h1", { className: `text-xl font-bold text-${themeMode}-800`, children: "Dashboard" }) }), _jsxs("div", { className: "flex items-center space-x-3", children: [showNotifications && (_jsx("button", { className: `p-2 rounded hover:bg-${themeMode}-100 transition-colors`, "aria-label": "Notifications" })), showThemeToggle && (_jsx("button", { onClick: handleThemeToggle, className: `p-2 rounded hover:bg-${themeMode}-100 transition-colors`, "aria-label": "Toggle theme" })), showUserProfile && (_jsx("div", { className: "relative", children: _jsx("button", { className: `p-2 rounded hover:bg-${themeMode}-100 transition-colors`, "aria-label": "User profile" }) }))] })] }) }));
};
export default Header;
