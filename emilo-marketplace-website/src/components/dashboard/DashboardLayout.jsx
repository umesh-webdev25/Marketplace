import { useState, useEffect } from 'react';
import { DashboardSidebar } from './DashboardSidebar';
import { DashboardHeader } from './DashboardHeader';
import { SupportWidget } from './SupportWidget';
import { authApi } from '../../api/authApi';

export const DashboardLayout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const data = await authApi.getMe();
        if (data && data.status === 'success' && data.data && data.data.user) {
          if (data.data.user.name) localStorage.setItem('userName', data.data.user.name);
          if (data.data.user.company) localStorage.setItem('companyName', data.data.user.company);
        }
      } catch (err) {
        console.error('Failed to fetch user data', err);
      }
    };
    fetchUser();
  }, []);

  return (
    <div className="min-h-screen bg-[#F8F7FC] font-sans selection:bg-brand-primary/30 selection:text-brand-dark">
      
      <DashboardSidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      
      {/* 270px left margin matches the sidebar width */}
      <div className="lg:pl-[270px] flex flex-col min-h-screen transition-all duration-300 w-full">
        <DashboardHeader onOpenSidebar={() => setIsSidebarOpen(true)} />
        
        <main className="flex-1 w-full min-w-0 pb-20">
          {children}
        </main>
      </div>

      <SupportWidget />
    </div>
  );
};
