import { Bell, Search, Menu, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export const TopNavbar = ({ onOpenSidebar }) => {
  const [initial, setInitial] = useState('U');
  const [storeSlug, setStoreSlug] = useState();

  useEffect(() => {
    const updateData = () => {
      let currentSlug = 'giftinglab';
      
      const userName = localStorage.getItem('userName');
      if (userName) {
        setInitial(userName.charAt(0).toUpperCase());
      }
      
      const marketplaceConfig = localStorage.getItem('marketplaceConfig');
      if (marketplaceConfig) {
        const parsed = JSON.parse(marketplaceConfig);
        if (parsed.name) {
          currentSlug = parsed.name;
        }
      } else {
        const companyName = localStorage.getItem('companyName');
        if (companyName) {
          currentSlug = companyName;
        }
      }
      
      setStoreSlug(currentSlug.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''));
    };

    updateData();
    const interval = setInterval(updateData, 500);
    return () => clearInterval(interval);
  }, []);
  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="flex items-center justify-between h-16 px-4 md:px-8">
        
        {/* Left: Mobile Menu & Breadcrumbs */}
        <div className="flex items-center gap-4">
          <button 
            onClick={onOpenSidebar}
            className="p-2 -ml-2 rounded-lg text-gray-500 hover:bg-gray-100 md:hidden"
            aria-label="Open Menu"
          >
            <Menu className="w-5 h-5" />
          </button>
          
          <div className="hidden sm:flex items-center text-sm">
            <span className="text-gray-400">Dashboard</span>
            <span className="mx-2 text-gray-300">/</span>
            <span className="font-medium text-brand-dark">Home</span>
          </div>
        </div>

        {/* Right: Actions & Profile */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Search */}
          <button className="p-2 text-gray-400 hover:text-brand-dark hover:bg-gray-100 rounded-full transition-colors hidden sm:block">
            <Search className="w-5 h-5" />
          </button>
          
          {/* Notifications */}
          <button className="relative p-2 text-gray-400 hover:text-brand-dark hover:bg-gray-100 rounded-full transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-brand-primary rounded-full border border-white"></span>
          </button>

          <div className="w-px h-6 bg-gray-200 mx-1 hidden sm:block"></div>

          {/* Buttons */}
          <a 
            href={`/store/${storeSlug}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-brand-dark transition-colors px-3 py-2 rounded-lg hover:bg-gray-50"
          >
            View Marketplace
            <ExternalLink className="w-4 h-4" />
          </a>
          
          <button className="hidden md:block px-4 py-2 bg-brand-primary text-white text-sm font-medium rounded-lg hover:bg-brand-primaryHover transition-colors shadow-sm">
            Go Live
          </button>

          {/* User Profile Dropdown */}
          <div className="flex items-center gap-3 pl-2 sm:pl-4 border-l border-gray-200 ml-1 sm:ml-2 cursor-pointer group">
            <div className="w-8 h-8 rounded-full bg-brand-light text-brand-primary flex items-center justify-center font-bold text-sm">
              {initial}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
