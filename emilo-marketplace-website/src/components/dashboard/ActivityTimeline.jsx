import { customerActivities } from '../../data/dashboardData';
import { User, ShoppingBag, Star, Gift, RotateCcw } from 'lucide-react';

const getIcon = (type) => {
  switch (type) {
    case 'user': return <User className="w-4 h-4 text-blue-600" />;
    case 'order': return <ShoppingBag className="w-4 h-4 text-green-600" />;
    case 'review': return <Star className="w-4 h-4 text-orange-600" />;
    case 'product': return <Gift className="w-4 h-4 text-brand-primary" />;
    case 'refund': return <RotateCcw className="w-4 h-4 text-red-600" />;
    default: return <User className="w-4 h-4 text-gray-600" />;
  }
};

const getIconBg = (type) => {
  switch (type) {
    case 'user': return 'bg-blue-100 border-blue-200';
    case 'order': return 'bg-green-100 border-green-200';
    case 'review': return 'bg-orange-100 border-orange-200';
    case 'product': return 'bg-brand-light border-brand-purple/30';
    case 'refund': return 'bg-red-100 border-red-200';
    default: return 'bg-gray-100 border-gray-200';
  }
};

export const ActivityTimeline = () => {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 h-full">
      <h2 className="text-lg font-bold text-gray-900 mb-6">Customer Activity</h2>
      
      <div className="relative border-l border-gray-200 ml-3 space-y-6">
        {customerActivities.map((activity, index) => (
          <div key={activity.id} className="relative pl-6">
            <div className={`absolute -left-3.5 top-0.5 w-7 h-7 rounded-full flex items-center justify-center border-2 border-white ${getIconBg(activity.type)}`}>
              {getIcon(activity.type)}
            </div>
            <div>
              <p className="text-sm text-gray-700 leading-snug">{activity.desc}</p>
              <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
