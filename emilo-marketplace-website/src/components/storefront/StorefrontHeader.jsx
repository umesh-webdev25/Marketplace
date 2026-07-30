import { Search, Sparkles, Inbox, PlusCircle, User, Menu } from 'lucide-react';
import { motion } from 'framer-motion';

export const StorefrontHeader = ({ storeData }) => {
  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between py-3 md:h-[72px] gap-3 md:gap-0">
          
          {/* Top Row for Mobile (Logo + Actions) / Left Side for Desktop */}
          <div className="flex items-center justify-between w-full md:w-auto">
            {/* Logo */}
            <div className="flex items-center gap-2 cursor-pointer">
              {storeData.logo ? (
                <img src={storeData.logo} alt="Store Logo" className="h-8 w-auto object-contain rounded" />
              ) : (
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: storeData.primaryColor || '#6B46C1' }}>
                    <Sparkles className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h1 className="text-base font-bold text-gray-900 leading-none">{storeData.name || 'GiftingLab'}</h1>
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold">Marketplace</span>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Actions */}
            <div className="flex md:hidden items-center gap-3">
              <button className="text-gray-500 hover:text-gray-900 transition-colors">
                <Search className="w-5 h-5" />
              </button>
              <button className="text-gray-500 hover:text-gray-900 transition-colors">
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Center Search (Hidden on Mobile, but we'll show it below main row on mobile) */}
          <div className="hidden md:flex flex-1 max-w-xl mx-8">
            <div className="relative w-full">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-full bg-gray-50 text-sm text-gray-900 focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary focus:bg-white transition-colors"
                placeholder="Search gifts..."
              />
            </div>
          </div>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-6">
            <button className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-brand-primary transition-colors">
              <PlusCircle className="w-4 h-4" />
              Post a new listing
            </button>
            <button className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-brand-primary transition-colors">
              <Inbox className="w-4 h-4" />
              Inbox
            </button>
            <div className="h-6 w-px bg-gray-200" />
            <button className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-brand-primary transition-colors group">
              <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center border border-gray-200 group-hover:border-brand-primary transition-colors">
                <User className="w-4 h-4 text-gray-500 group-hover:text-brand-primary" />
              </div>
            </button>
          </div>

          {/* Mobile Search Input (Visible only on mobile) */}
          <div className="flex md:hidden w-full pb-1">
            <div className="relative w-full">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-full bg-gray-50 text-sm text-gray-900 focus:outline-none focus:ring-1 focus:border-brand-primary"
                placeholder="Search gifts..."
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
