import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { sidebarMenu, bottomMenu } from '../../data/sidebarMenu';
import { ChevronDown, ChevronsUpDown, X } from 'lucide-react';

export const Sidebar = ({ isOpen, onClose }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [openGroups, setOpenGroups] = useState({
    Build: true,
    Marketing: false
  });
  const [isWorkspaceOpen, setIsWorkspaceOpen] = useState(false);
  const [companyName, setCompanyName] = useState('GiftingLab');

  useEffect(() => {
    const updateName = () => {
      // First try to get the dynamically built store name
      const marketplaceConfig = localStorage.getItem('marketplaceConfig');
      if (marketplaceConfig) {
        const parsed = JSON.parse(marketplaceConfig);
        if (parsed.name) {
          setCompanyName(parsed.name);
          return;
        }
      }
      
      // Fallback to the DB company name from login
      const savedCompany = localStorage.getItem('companyName');
      if (savedCompany) {
        setCompanyName(savedCompany);
        return;
      }
      
      // Default
      setCompanyName('GiftingLab');
    };

    updateName();
    const interval = setInterval(updateName, 500);
    return () => clearInterval(interval);
  }, []);

  const toggleGroup = (title) => {
    setOpenGroups(prev => ({
      ...prev,
      [title]: !prev[title]
    }));
  };

  const handleAction = (action) => {
    if (action === 'logout') {
      localStorage.removeItem('isAuthenticated');
      navigate('/login');
    }
  };

  const sidebarContent = (
    <div className="h-full bg-brand-light/30 border-r border-brand-purple/20 flex flex-col w-64">
      {/* Sidebar Header / Workspace */}
      <div className="p-4 border-b border-brand-purple/10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-brand-primary rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">{companyName.charAt(0).toUpperCase()}</span>
          </div>
          <div>
            <h2 className="text-sm font-bold text-brand-dark leading-tight">{companyName}</h2>
          </div>
        </div>
        <button 
          onClick={() => setIsWorkspaceOpen(!isWorkspaceOpen)}
          className="p-1 hover:bg-white rounded text-gray-500"
        >
          <ChevronsUpDown className="w-4 h-4" />
        </button>
      </div>

      {/* Main Navigation - Scrollable */}
      <div className="flex-1 overflow-y-auto py-4 px-3 space-y-6">
        {sidebarMenu.map((section, idx) => (
          <div key={idx}>
            {section.title !== 'Overview' && (
              <div 
                className={`flex items-center justify-between px-3 mb-2 ${section.isGroup ? 'cursor-pointer group' : ''}`}
                onClick={() => section.isGroup && toggleGroup(section.title)}
              >
                <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  {section.title}
                </h3>
                {section.isGroup && (
                  <ChevronDown 
                    className={`w-4 h-4 text-gray-400 transition-transform duration-200 group-hover:text-gray-600 ${openGroups[section.title] ? 'rotate-180' : ''}`}
                  />
                )}
              </div>
            )}
            
            <AnimatePresence>
              {(!section.isGroup || openGroups[section.title]) && (
                <motion.ul 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="space-y-1 overflow-hidden"
                >
                  {section.items.map((item, itemIdx) => {
                    const isActive = location.pathname === item.path;
                    const Icon = item.icon;
                    return (
                      <li key={itemIdx}>
                        <Link
                          to={item.path}
                          className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                            isActive 
                              ? 'bg-brand-primary text-white shadow-sm shadow-brand-primary/20' 
                              : 'text-gray-600 hover:bg-white hover:text-brand-dark'
                          }`}
                        >
                          <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-gray-400'}`} />
                          {item.name}
                        </Link>
                      </li>
                    );
                  })}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      {/* Bottom Menu */}
      <div className="p-3 border-t border-brand-purple/10 space-y-1 bg-gray-50/50">
        {bottomMenu.map((item, idx) => {
          const Icon = item.icon;
          return item.action ? (
            <button
              key={idx}
              onClick={() => handleAction(item.action)}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-white hover:text-red-600 transition-colors"
            >
              <Icon className="w-4 h-4 text-gray-400" />
              {item.name}
            </button>
          ) : (
            <Link
              key={idx}
              to={item.path}
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-white hover:text-brand-dark transition-colors"
            >
              <Icon className="w-4 h-4 text-gray-400" />
              {item.name}
            </Link>
          );
        })}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar (Fixed) */}
      <div className="hidden md:block fixed inset-y-0 left-0 z-40 bg-white">
        {sidebarContent}
      </div>

      {/* Mobile Off-canvas Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 bg-gray-900/50 z-40 md:hidden backdrop-blur-sm"
            />
            {/* Drawer */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', bounce: 0, duration: 0.3 }}
              className="fixed inset-y-0 left-0 z-50 bg-white shadow-2xl md:hidden w-64 flex flex-col"
            >
              <button 
                onClick={onClose}
                className="absolute top-4 right-[-40px] p-2 bg-white rounded-r-lg shadow-md text-gray-500"
              >
                <X className="w-5 h-5" />
              </button>
              {sidebarContent}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
