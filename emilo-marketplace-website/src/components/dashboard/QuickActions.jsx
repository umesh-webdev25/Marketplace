import { Gift, BadgePercent, Tags, UserPlus, Bell, Settings } from 'lucide-react';
import { motion } from 'framer-motion';

const actions = [
  { name: 'Add Gift Product', icon: Gift },
  { name: 'Create Coupon', icon: BadgePercent },
  { name: 'Add Category', icon: Tags },
  { name: 'Invite Seller', icon: UserPlus },
  { name: 'Send Notification', icon: Bell },
  { name: 'Customize Store', icon: Settings }
];

export const QuickActions = () => {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 h-full flex flex-col">
      <h2 className="text-lg font-bold text-gray-900 mb-6">Quick Actions</h2>
      <div className="grid grid-cols-2 gap-4 flex-1">
        {actions.map((action, idx) => {
          const Icon = action.icon;
          return (
            <motion.button
              key={idx}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex flex-col items-center justify-center p-4 bg-brand-light/30 border border-brand-purple/10 rounded-xl hover:bg-brand-light hover:border-brand-purple/30 transition-colors group"
            >
              <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center mb-3 group-hover:text-brand-primary transition-colors text-brand-dark">
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium text-gray-700 text-center">{action.name}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};
