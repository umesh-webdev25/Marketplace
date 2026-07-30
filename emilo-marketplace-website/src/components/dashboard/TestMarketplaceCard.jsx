import { ExternalLink, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const TestMarketplaceCard = () => {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 md:p-8 mb-6">
      <h2 className="text-xl font-bold text-gray-900 mb-2">Step 1: Test your marketplace</h2>
      <p className="text-gray-500 mb-6">
        Your marketplace has been created. Follow the steps below to test the core marketplace flow.
      </p>

      <ol className="list-decimal list-outside ml-5 space-y-4 text-gray-700 mb-8 font-medium">
        <li className="pl-2">
          <Link to="#" className="text-brand-primary hover:text-brand-dark transition-colors inline-flex items-center gap-1">
            Create a new customer account <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </li>
        <li className="pl-2">
          Publish your first gift listing
        </li>
        <li className="pl-2">
          Create a seller account
        </li>
        <li className="pl-2">
          <Link to="#" className="text-brand-primary hover:text-brand-dark transition-colors inline-flex items-center gap-1">
            Find and preview your listing <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </li>
        <li className="pl-2">
          Start a test transaction
        </li>
      </ol>

      <div className="pt-6 border-t border-gray-100 flex flex-wrap items-center gap-6">
        <Link to="#" className="flex items-center gap-1 text-sm font-medium text-brand-primary hover:text-brand-dark transition-colors group">
          <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-brand-primary transition-colors" />
          Watch a video
        </Link>
        <Link to="#" className="flex items-center gap-1 text-sm font-medium text-brand-primary hover:text-brand-dark transition-colors group">
          <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-brand-primary transition-colors" />
          Read a guide
        </Link>
        <Link to="#" className="flex items-center gap-1 text-sm font-medium text-brand-primary hover:text-brand-dark transition-colors group">
          <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-brand-primary transition-colors" />
          Book a call
        </Link>
      </div>
    </div>
  );
};
