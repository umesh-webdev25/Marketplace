import { ExternalLink, PlayCircle, LifeBuoy, Users, BookOpen } from 'lucide-react';

export const HelpCard = () => {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
      <h2 className="text-lg font-bold text-gray-900 mb-4">Need help?</h2>
      <div className="space-y-3">
        <a href="#" className="flex items-center justify-between p-3 rounded-xl border border-gray-100 hover:border-brand-primary hover:bg-brand-light/30 transition-all group">
          <div className="flex items-center gap-3">
            <PlayCircle className="w-5 h-5 text-gray-400 group-hover:text-brand-primary" />
            <span className="text-sm font-medium text-gray-700">Take a dashboard tour</span>
          </div>
        </a>
        <a href="#" className="flex items-center justify-between p-3 rounded-xl border border-gray-100 hover:border-brand-primary hover:bg-brand-light/30 transition-all group">
          <div className="flex items-center gap-3">
            <BookOpen className="w-5 h-5 text-gray-400 group-hover:text-brand-primary" />
            <span className="text-sm font-medium text-gray-700">Visit Help Center</span>
          </div>
          <ExternalLink className="w-4 h-4 text-gray-400" />
        </a>
        <a href="#" className="flex items-center justify-between p-3 rounded-xl border border-gray-100 hover:border-brand-primary hover:bg-brand-light/30 transition-all group">
          <div className="flex items-center gap-3">
            <LifeBuoy className="w-5 h-5 text-gray-400 group-hover:text-brand-primary" />
            <span className="text-sm font-medium text-gray-700">Contact support</span>
          </div>
        </a>
        <a href="#" className="flex items-center justify-between p-3 rounded-xl border border-gray-100 hover:border-brand-primary hover:bg-brand-light/30 transition-all group">
          <div className="flex items-center gap-3">
            <Users className="w-5 h-5 text-gray-400 group-hover:text-brand-primary" />
            <span className="text-sm font-medium text-gray-700">Join seller community</span>
          </div>
          <ExternalLink className="w-4 h-4 text-gray-400" />
        </a>
      </div>
    </div>
  );
};
