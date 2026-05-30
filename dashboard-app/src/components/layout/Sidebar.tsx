import React from 'react';
import { useDashboardStore } from '@/store/dashboardStore';
import { NavItem } from '@/types/navigation';

const Sidebar: React.FC<{ 
  sidebarConfig: any; 
  layoutConfig: any;
  uiState: { sidebarCollapsed: boolean; themeMode: string };
}> = ({ sidebarConfig, layoutConfig, uiState }) => {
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

  const isActive = (item: NavItem) => {
    if (!item.screenId) return false;
    return item.screenId === currentScreenId;
  };

  return (
    <aside className={sidebarClass}>
      {showLogo && (
        <div className="flex items-center p-4">
          <img 
            src="/logo.png" 
            alt="Logo" 
            className="h-8 w-auto"
          />
        </div>
      )}
      <nav className="mt-4 space-y-2">
        {navigation.map((item: NavItem) => (
          <div key={item.id || item.screenId || item.label} className="group">
            {item.children ? (
              <>
                <button 
                  onClick={() => { /* toggle submenu */ }}
                  className={`flex w-items-center p-3 text-left rounded-lg hover:bg-${themeMode}-100 transition-colors duration-200 ${
                    isActive(item) ? `bg-${themeMode}-200` : ''
                  }`}
                >
                  {item.icon && (
                    <div className="flex-shrink-0 h-5 w-5">
                      {/* Render icon */}
                    </div>
                  )}
                  <span className={`ml-3 ${sidebarCollapsed ? 'hidden' : 'block'}`}>
                    {item.label}
                  </span>
                  <span className={`ml-auto transition-transform duration-200 ${sidebarCollapsed ? 'hidden' : 'block'}`}>
                    {/* Chevron down icon */}
                  </span>
                </button>
                {/* Submenu items */}
                <div className="ml-4 space-y-1">
                  {item.children?.map((child: NavItem) => (
                    <div key={child.id} className="pl-2">
                      <button 
                        onClick={() => { /* navigate to child screen */ }}
                        className={`flex w-items-center p-2 text-sm rounded hover:bg-${themeMode}-100 ${
                          isActive(child) ? `bg-${themeMode}-200` : ''
                        }`}
                      >
                        {child.icon && (
                          <div className="flex-shrink-0 h-4 w-4">
                            {/* Render icon */}
                          </div>
                        )}
                        <span className={`ml-2 ${sidebarCollapsed ? 'hidden' : 'block'}`}>
                          {child.label}
                        </span>
                      </button>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <button 
                onClick={() => { /* navigate to item.screenId */ }}
                className={`flex w-items-center p-3 text-left rounded-lg hover:bg-${themeMode}-100 transition-colors duration-200 ${
                  isActive(item) ? `bg-${themeMode}-200` : ''
                }`}
              >
                {item.icon && (
                  <div className="flex-shrink-0 h-5 w-5">
                    {/* Render icon */}
                  </div>
                )}
                <span className={`ml-3 ${sidebarCollapsed ? 'hidden' : 'block'}`}>
                  {item.label}
                </span>
              </button>
            )}
          </div>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;