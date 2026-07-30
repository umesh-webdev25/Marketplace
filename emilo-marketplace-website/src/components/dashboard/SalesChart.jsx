import { ChevronDown, MoreVertical } from 'lucide-react';

export const SalesChart = () => {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold text-gray-900">Sales Overview</h2>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-gray-600 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors">
            Last 30 Days
            <ChevronDown className="w-4 h-4 text-gray-400" />
          </button>
          <button className="p-1.5 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-50">
            <MoreVertical className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div>
          <p className="text-xs text-gray-500 mb-1">Gross sales</p>
          <p className="text-lg font-bold text-gray-900">₹4,82,500</p>
        </div>
        <div>
          <p className="text-xs text-gray-500 mb-1">Platform commission</p>
          <p className="text-lg font-bold text-brand-primary">₹48,250</p>
        </div>
        <div>
          <p className="text-xs text-gray-500 mb-1">Seller payout</p>
          <p className="text-lg font-bold text-gray-700">₹4,24,600</p>
        </div>
        <div>
          <p className="text-xs text-gray-500 mb-1">Refunds</p>
          <p className="text-lg font-bold text-red-500">₹9,650</p>
        </div>
      </div>

      {/* Custom SVG Area Chart replacing Chart.js dependency */}
      <div className="flex-1 relative min-h-[200px] w-full mt-auto flex items-end">
        {/* Y Axis Grid lines */}
        <div className="absolute inset-0 flex flex-col justify-between pointer-events-none pb-6">
          {[4, 3, 2, 1, 0].map((i) => (
            <div key={i} className="w-full border-t border-dashed border-gray-100 flex items-center">
              <span className="text-[10px] text-gray-400 -mt-4 ml-1">{i * 25}k</span>
            </div>
          ))}
        </div>

        {/* SVG Chart */}
        <div className="w-full h-full relative pb-6 z-10">
          <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
            {/* Orders Area (Light Purple) */}
            <path 
              d="M0,100 L0,70 Q10,60 20,80 T40,60 T60,50 T80,40 T100,20 L100,100 Z" 
              fill="rgba(139, 92, 246, 0.1)" 
            />
            <path 
              d="M0,70 Q10,60 20,80 T40,60 T60,50 T80,40 T100,20" 
              fill="none" 
              stroke="#DDD6FE" 
              strokeWidth="2" 
              vectorEffect="non-scaling-stroke"
            />
            
            {/* Revenue Area (Primary Purple) */}
            <path 
              d="M0,100 L0,90 Q15,85 25,60 T50,70 T75,30 T100,10 L100,100 Z" 
              fill="url(#gradientPurple)" 
            />
            <path 
              d="M0,90 Q15,85 25,60 T50,70 T75,30 T100,10" 
              fill="none" 
              stroke="#8B5CF6" 
              strokeWidth="3" 
              vectorEffect="non-scaling-stroke"
            />

            <defs>
              <linearGradient id="gradientPurple" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="rgba(139, 92, 246, 0.3)" />
                <stop offset="100%" stopColor="rgba(139, 92, 246, 0.0)" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* X Axis Labels */}
        <div className="absolute bottom-0 inset-x-0 flex justify-between text-[10px] text-gray-400 px-4">
          <span>Mon</span>
          <span>Tue</span>
          <span>Wed</span>
          <span>Thu</span>
          <span>Fri</span>
          <span>Sat</span>
          <span>Sun</span>
        </div>
      </div>
      
      <div className="flex items-center gap-4 mt-4 text-xs font-medium text-gray-500 justify-center">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-brand-primary"></span> Revenue
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-brand-purple"></span> Orders
        </div>
      </div>
    </div>
  );
};
