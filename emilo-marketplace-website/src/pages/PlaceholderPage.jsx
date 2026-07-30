import { DashboardLayout } from '../components/dashboard/DashboardLayout';
import { useLocation } from 'react-router-dom';

export const PlaceholderPage = () => {
  const location = useLocation();
  const title = location.pathname.split('/').pop().replace(/-/g, ' ');

  return (
    <DashboardLayout>
      <div className="p-4 md:p-8 max-w-[1600px] mx-auto h-full flex flex-col">
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-brand-dark capitalize mb-2">{title}</h1>
          <p className="text-sm text-gray-500">Manage your {title} here.</p>
        </div>
        
        <div className="flex-1 bg-white border border-dashed border-gray-300 rounded-2xl flex flex-col items-center justify-center p-12 text-center">
          <div className="w-16 h-16 bg-brand-light rounded-2xl flex items-center justify-center mb-4 text-brand-primary">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
              <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
              <line x1="12" y1="22.08" x2="12" y2="12"></line>
            </svg>
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2 capitalize">{title} Page Coming Soon</h2>
          <p className="text-gray-500 max-w-sm mb-6">
            We are working hard to build the {title} module. Check back later for updates.
          </p>
          <button className="px-4 py-2 bg-brand-primary text-white font-medium rounded-xl hover:bg-brand-primaryHover transition-colors">
            Go back Dashboard
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
};
