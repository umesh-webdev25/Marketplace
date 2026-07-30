import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  ChevronDown, 
  ChevronRight, 
  Home, 
  X,
  LogOut
} from 'lucide-react';
import { manageMenu, buildMenu, bottomMenu } from '../../data/dashboardMenu';

export const DashboardSidebar = ({ isOpen, onClose }) => {
  const [expandedManage, setExpandedManage] = useState(false);
  const [expandedBuild, setExpandedBuild] = useState(true);
  const [expandedSubmenus, setExpandedSubmenus] = useState({ 'General': true });
  
  const toggleSubmenu = (name, e) => {
    e.preventDefault();
    setExpandedSubmenus(prev => ({ ...prev, [name]: !prev[name] }));
  };

  const [storeName, setStoreName] = useState('GiftingLab Marketplace');
  
  useEffect(() => {
    const updateName = () => {
      const company = localStorage.getItem('companyName');
      if (company) setStoreName(`${company} Marketplace`);
    };
    updateName();
    const interval = setInterval(updateName, 1000);
    return () => clearInterval(interval);
  }, []);

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-[#F8F7FC] border-r border-gray-200 w-[270px]">
      
      {/* Workspace Selector */}
      <div className="p-4 border-b border-gray-200 shrink-0">
        <button className="w-full flex items-center justify-between bg-white border border-gray-200 rounded-xl p-3 hover:border-brand-primary transition-colors shadow-sm group">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-8 h-8 rounded-lg bg-brand-primary flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div className="text-left min-w-0">
              <p className="text-sm font-bold text-gray-900 truncate">{storeName}</p>
              <p className="text-xs text-gray-500 flex items-center gap-1">
                Workspace: <span className="font-semibold text-gray-700">Test</span>
              </p>
            </div>
          </div>
          <ChevronDown className="w-4 h-4 text-gray-400 group-hover:text-brand-primary shrink-0" />
        </button>
      </div>

      {/* Scrollable Navigation */}
      <div className="flex-1 overflow-y-auto py-4 px-3 space-y-6">
        
        {/* Home */}
        <div>
          <Link 
            to="/dashboard" 
            className="flex items-center gap-3 w-full px-3 py-2.5 bg-brand-light text-brand-primary rounded-lg font-medium transition-colors"
          >
            <Home className="w-5 h-5" />
            Home
          </Link>
        </div>

        {/* Manage Section */}
        <div>
          <button 
            onClick={() => setExpandedManage(!expandedManage)}
            className="flex items-center justify-between w-full px-3 py-2 text-sm font-bold text-gray-400 uppercase tracking-wider hover:text-gray-700 transition-colors"
          >
            Manage
            <motion.div animate={{ rotate: expandedManage ? 90 : 0 }}>
              <ChevronRight className="w-4 h-4" />
            </motion.div>
          </button>
          
          <AnimatePresence>
            {expandedManage && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="pt-2 space-y-1">
                  {manageMenu.map((item) => (
                    <Link
                      key={item.name}
                      to={item.path}
                      className="flex items-center gap-3 w-full px-3 py-2 text-gray-600 hover:bg-gray-100 hover:text-gray-900 rounded-lg transition-colors"
                    >
                      <item.icon className="w-4 h-4" />
                      <span className="text-sm font-medium">{item.name}</span>
                    </Link>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Build Section */}
        <div>
          <button 
            onClick={() => setExpandedBuild(!expandedBuild)}
            className="flex items-center justify-between w-full px-3 py-2 text-sm font-bold text-gray-400 uppercase tracking-wider hover:text-gray-700 transition-colors"
          >
            Build
            <motion.div animate={{ rotate: expandedBuild ? 90 : 0 }}>
              <ChevronRight className="w-4 h-4" />
            </motion.div>
          </button>
          
          <AnimatePresence>
            {expandedBuild && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="pt-2 space-y-1">
                  {buildMenu.map((item) => (
                    <div key={item.name}>
                      {item.subItems ? (
                        <>
                          <button
                            onClick={(e) => toggleSubmenu(item.name, e)}
                            className="flex items-center justify-between w-full px-3 py-2 text-gray-600 hover:bg-gray-100 hover:text-gray-900 rounded-lg transition-colors group"
                          >
                            <div className="flex items-center gap-3">
                              <item.icon className="w-4 h-4 text-gray-400 group-hover:text-gray-600" />
                              <span className="text-sm font-medium">{item.name}</span>
                            </div>
                            <ChevronDown 
                              className={`w-3.5 h-3.5 text-gray-400 transition-transform duration-200 ${expandedSubmenus[item.name] ? 'rotate-180' : ''}`} 
                            />
                          </button>
                          <AnimatePresence>
                            {expandedSubmenus[item.name] && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden"
                              >
                                <div className="pl-10 pr-3 py-1 space-y-1">
                                  {item.subItems.map((sub) => (
                                    <Link
                                      key={sub.name}
                                      to={sub.path}
                                      className="block px-3 py-2 text-sm text-gray-500 hover:bg-gray-50 hover:text-brand-primary rounded-lg transition-colors"
                                    >
                                      {sub.name}
                                    </Link>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </>
                      ) : (
                        <Link
                          to={item.path}
                          className="flex items-center gap-3 w-full px-3 py-2 text-gray-600 hover:bg-gray-100 hover:text-gray-900 rounded-lg transition-colors group"
                        >
                          <item.icon className="w-4 h-4 text-gray-400 group-hover:text-gray-600" />
                          <span className="text-sm font-medium">{item.name}</span>
                        </Link>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Divider */}
        <div className="h-px bg-gray-200 mx-3" />

        {/* Bottom Section */}
        <div className="space-y-1">
          {bottomMenu.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className="flex items-center gap-3 w-full px-3 py-2 text-gray-600 hover:bg-gray-100 hover:text-gray-900 rounded-lg transition-colors"
            >
              <item.icon className="w-4 h-4" />
              <span className="text-sm font-medium">{item.name}</span>
            </Link>
          ))}
        </div>

      </div>

      {/* User / Logout */}
      <div className="p-4 border-t border-gray-200 shrink-0">
        <button className="flex items-center gap-3 w-full px-3 py-2 text-gray-600 hover:bg-gray-100 hover:text-gray-900 rounded-lg transition-colors">
          <LogOut className="w-4 h-4 text-gray-400" />
          <div className="text-left">
            <span className="text-sm font-medium block">Log out</span>
            <span className="text-xs text-gray-500 block truncate">{localStorage.getItem('userName') || 'User'}</span>
          </div>
        </button>
      </div>
      
    </div>
  );

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-gray-900/50 z-40 lg:hidden backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block fixed inset-y-0 left-0 z-30 h-screen">
        <SidebarContent />
      </aside>

      {/* Mobile Drawer */}
      <motion.aside
        initial={{ x: '-100%' }}
        animate={{ x: isOpen ? 0 : '-100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed inset-y-0 left-0 z-50 lg:hidden h-screen shadow-2xl"
      >
        <SidebarContent />
        <button 
          onClick={onClose}
          className="absolute top-4 -right-12 p-2 bg-white rounded-lg shadow-sm text-gray-500"
        >
          <X className="w-5 h-5" />
        </button>
      </motion.aside>
    </>
  );
};
