import { upcomingDeliveries } from '../../data/dashboardData';
import { CalendarClock, MapPin } from 'lucide-react';

export const UpcomingDeliveries = () => {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden h-full flex flex-col">
      <div className="p-6 border-b border-gray-100 flex items-center justify-between">
        <h2 className="text-lg font-bold text-gray-900">Upcoming Deliveries</h2>
        <select className="text-sm font-medium text-gray-600 bg-gray-50 border border-gray-200 rounded-lg px-2 py-1 outline-none">
          <option>Today</option>
          <option>Tomorrow</option>
          <option>This Week</option>
        </select>
      </div>

      <div className="p-6 space-y-4">
        {upcomingDeliveries.map((delivery) => (
          <div key={delivery.id} className="p-4 border border-gray-100 rounded-xl hover:border-brand-purple/30 hover:shadow-sm transition-all group">
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-sm font-bold text-gray-900 group-hover:text-brand-primary transition-colors">{delivery.customer}</h3>
              <span className="text-xs font-medium px-2 py-0.5 rounded bg-brand-light text-brand-primary">
                {delivery.status}
              </span>
            </div>
            
            <p className="text-sm text-gray-600 mb-3">{delivery.product}</p>
            
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <div className="flex items-center gap-1.5">
                <CalendarClock className="w-3.5 h-3.5" />
                {delivery.date}
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                {delivery.city}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
