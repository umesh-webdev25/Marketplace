import { AlertCircle, CheckCircle2 } from 'lucide-react';

export const MarketplaceStatus = () => {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold text-gray-900">Marketplace Status</h2>
        <span className="px-3 py-1 bg-orange-100 text-orange-700 text-xs font-bold rounded-full uppercase tracking-wider">
          Draft
        </span>
      </div>

      <div className="space-y-4 mb-6">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
          <div>
            <p className="text-sm font-medium text-gray-900">Branding configured</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
          <div>
            <p className="text-sm font-medium text-gray-900">Payment connected</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-orange-500 shrink-0" />
          <div>
            <p className="text-sm font-medium text-gray-900">Delivery settings pending</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-gray-400 shrink-0" />
          <div>
            <p className="text-sm font-medium text-gray-900 text-gray-500">Marketplace not published</p>
          </div>
        </div>
      </div>

      <button className="w-full py-2.5 bg-brand-primary text-white font-medium text-sm rounded-xl hover:bg-brand-primaryHover transition-colors shadow-sm">
        Review and Go Live
      </button>
    </div>
  );
};
