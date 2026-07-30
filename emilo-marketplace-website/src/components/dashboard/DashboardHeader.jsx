import { useState, useEffect } from 'react';
import { Menu, Bell, ExternalLink, ChevronDown, User, Settings, CreditCard, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const DashboardHeader = ({ onOpenSidebar }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [storeSlug, setStoreSlug] = useState('giftinglab');
  const [initial, setInitial] = useState('U');

  useEffect(() => {
    const updateData = () => {
      const userName = localStorage.getItem('userName');
      if (userName) setInitial(userName.charAt(0).toUpperCase());
      
      const company = localStorage.getItem('companyName');
      if (company) setStoreSlug(company.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''));
    };
    updateData();
    const interval = setInterval(updateData, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="sticky top-0 z-20 bg-white border-b border-gray-200 h-16 w-full">
      <div className="flex items-center justify-between h-full px-4 sm:px-6">
        
        {/* Left: Mobile Menu Trigger */}
        <div className="flex items-center">
          <button 
            onClick={onOpenSidebar}
            className="p-2 -ml-2 rounded-lg text-gray-500 hover:bg-gray-100 lg:hidden"
            aria-label="Open Menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>

        {/* Right: Actions & Profile */}
        <div className="flex items-center gap-3 sm:gap-4">
          
          <a 
            href={`/store/${storeSlug}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-2 text-sm font-medium text-brand-primary hover:text-brand-dark transition-colors px-3 py-2"
          >
            View marketplace
            <ExternalLink className="w-4 h-4" />
          </a>
          
          <button className="hidden sm:block px-4 py-2 bg-brand-primary text-white text-sm font-medium rounded-lg hover:bg-brand-primaryHover transition-colors shadow-sm">
            Go live
          </button>

          <div className="w-px h-6 bg-gray-200 mx-1 hidden sm:block"></div>

          <button className="relative p-2 text-gray-400 hover:text-gray-900 transition-colors rounded-full hover:bg-gray-100">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
          </button>

          {/* User Dropdown */}
          <div className="relative">
            <button 
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-2 p-1 rounded-full hover:bg-gray-100 transition-colors focus:outline-none"
            >
              <div className="w-8 h-8 rounded-full bg-brand-light text-brand-primary flex items-center justify-center font-bold text-sm">
                {initial}
              </div>
              <ChevronDown className="w-4 h-4 text-gray-500 hidden sm:block" />
            </button>

            <AnimatePresence>
              {dropdownOpen && (
                <>
                  <div 
                    className="fixed inset-0 z-30"
                    onClick={() => setDropdownOpen(false)}
                  />
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-1 z-40"
                  >
                    <button className="flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                      <User className="w-4 h-4 text-gray-400" /> Profile
                    </button>
                    <button className="flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                      <Settings className="w-4 h-4 text-gray-400" /> Account settings
                    </button>
                    <button className="flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                      <CreditCard className="w-4 h-4 text-gray-400" /> Billing
                    </button>
                    <div className="h-px bg-gray-100 my-1" />
                    <button className="flex items-center gap-2 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors">
                      <LogOut className="w-4 h-4 text-red-500" /> Logout
                    </button>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </header>
  );
};
