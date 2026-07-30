import { CheckCircle2, AlertCircle } from 'lucide-react';

export const GoLiveCard = () => {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 md:p-8 mb-6">
      <h2 className="text-xl font-bold text-gray-900 mb-2">Step 3: Subscribe to go live</h2>
      <p className="text-gray-500 mb-6">
        Once your marketplace is ready, publish it for real customers and connect your custom domain.
      </p>

      <div className="space-y-4 mb-8">
        <div className="flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 text-green-600" />
          <span className="text-gray-700 font-medium">Marketplace branding configured</span>
        </div>
        <div className="flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-amber-500" />
          <span className="text-gray-700 font-medium">Payment setup incomplete</span>
        </div>
        <div className="flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 text-green-600" />
          <span className="text-gray-700 font-medium">Delivery settings configured</span>
        </div>
        <div className="flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-amber-500" />
          <span className="text-gray-700 font-medium">Marketplace still in draft mode</span>
        </div>
      </div>

      <button className="px-8 py-3 bg-brand-primary text-white font-bold rounded-full hover:bg-brand-primaryHover transition-colors shadow-sm">
        Go live
      </button>
    </div>
  );
};
