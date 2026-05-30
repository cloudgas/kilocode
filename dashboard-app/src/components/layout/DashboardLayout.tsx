import React from 'react';
import { useDashboardStore } from '@/store/dashboardStore';
import Sidebar from './Sidebar';
import Header from './Header';
import { LayoutConfig } from '@/types/layout';

const DashboardLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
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

  return (
    <div className={containerClass}>
      <Header headerConfig={header} layoutConfig={layout} />
      <div className="flex min-h-[calc(100vh-{$header.height}px)]">
        <Sidebar sidebarConfig={sidebar} layoutConfig={layout} uiState={{ sidebarCollapsed, themeMode }} />
        <main className={mainClass}>
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;