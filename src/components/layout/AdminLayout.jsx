import React, { useState, Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { AdminFilterProvider } from '../../context';
import { AdminSidebar } from './AdminSidebar';
import { AdminHeader } from './AdminHeader';

export const AdminLayout = ({ children }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const handleToggleCollapse = () => {
    setIsCollapsed((prev) => !prev);
  };

  const handleOpenMobile = () => {
    setIsMobileOpen(true);
  };

  const handleCloseMobile = () => {
    setIsMobileOpen(false);
  };

  return (
    <AdminFilterProvider>
      <div className="admin-scope min-h-screen bg-background dark:bg-[var(--dark-bg-page)] font-body text-on-background dark:text-[var(--dark-text-body)] selection:bg-primary/20 selection:text-primary">
        {/* 1. Admin Sidebar */}
        <AdminSidebar
          isCollapsed={isCollapsed}
          isMobileOpen={isMobileOpen}
          onCloseMobile={handleCloseMobile}
        />

        {/* 2. Admin Header */}
        <AdminHeader
          isCollapsed={isCollapsed}
          onToggleCollapse={handleToggleCollapse}
          onOpenMobile={handleOpenMobile}
        />

        {/* 3. Main Content Workspace */}
        <div
          className={`transition-all duration-300 min-h-screen pt-16 ${
            isCollapsed ? 'pl-0 lg:pl-20' : 'pl-0 lg:pl-64'
          }`}
        >
          <main className="w-full min-h-[calc(100vh-4rem)] p-4 sm:p-6 lg:p-8">
            <Suspense
              fallback={
                <div className="w-full h-96 flex flex-col items-center justify-center gap-3 text-primary animate-fadeIn">
                  <span className="material-symbols-outlined text-4xl animate-spin">
                    progress_activity
                  </span>
                  <span className="font-sans text-xs tracking-wider uppercase text-on-surface-variant font-medium">
                    Đang nạp dữ liệu quản trị...
                  </span>
                </div>
              }
            >
              {children || <Outlet />}
            </Suspense>
          </main>
        </div>
      </div>
    </AdminFilterProvider>
  );
};

export default AdminLayout;

