import React from 'react';
import { useDashboardStore } from '@/store/dashboardStore';
import BusinessSwitcher from '@/components/layout/BusinessSwitcher';
import { Button } from '@/components/ui/button';

const Header: React.FC<{ 
  headerConfig: any; 
  layoutConfig: any;
}> = ({ headerConfig, layoutConfig }) => {
  const { businesses, currentBusinessId, setCurrentBusinessId, themeMode, setThemeMode } = useDashboardStore();
  const { height, showBusinessSwitcher, showThemeToggle, showNotifications, showUserProfile } = headerConfig;

  const handleThemeToggle = () => {
    setThemeMode(themeMode === 'light' ? 'dark' : 'light');
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 h-[${height}px] bg-${themeMode}-100 border-b border-${themeMode}-200`}>
      <div className={`flex h-[${height}px] items-center justify-between px-4`}>
        {/* Business Switcher */}
        {showBusinessSwitcher && businesses.length > 1 && (
          <BusinessSwitcher 
            businesses={businesses} 
            currentBusinessId={currentBusinessId} 
            onBusinessChange={setCurrentBusinessId} 
          />
        )}

        {/* Centered Title or Logo */}
        <div className="flex-1 flex items-center justify-center">
          <h1 className={`text-xl font-bold text-${themeMode}-800`}>
            Dashboard
          </h1>
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center space-x-3">
          {showNotifications && (
            <button 
              className={`p-2 rounded hover:bg-${themeMode}-100 transition-colors`}
              aria-label="Notifications"
            >
              {/* Bell icon */}
            </button>
          )}
          {showThemeToggle && (
            <button 
              onClick={handleThemeToggle}
              className={`p-2 rounded hover:bg-${themeMode}-100 transition-colors`}
              aria-label="Toggle theme"
            >
              {/* Moon/Sun icon */}
            </button>
          )}
          {showUserProfile && (
            <div className="relative">
              <button 
                className={`p-2 rounded hover:bg-${themeMode}-100 transition-colors`}
                aria-label="User profile"
              >
                {/* Avatar */}
              </button>
              {/* Profile dropdown */}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;