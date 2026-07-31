import { useState, useEffect } from 'react';
import { DashboardLayout } from '../components/dashboard/DashboardLayout';
import { ExternalLink, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';

import { marketplaceSettingsApi } from '../api/marketplaceSettingsApi';

export const DomainPage = () => {
  const [storeSlug, setStoreSlug] = useState('giftinglab');

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const response = await marketplaceSettingsApi.getSettings();
        if (response.status === 'success' && response.data?.settings) {
          const company = response.data.settings.marketplace?.name || localStorage.getItem('companyName') || 'giftinglab';
          setStoreSlug(company.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''));
        }
      } catch (err) {
        console.error('Failed to fetch domain settings', err);
        const company = localStorage.getItem('companyName') || 'giftinglab';
        setStoreSlug(company.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''));
      }
    };
    fetchSettings();
  }, []);

  const testUrl = `https://${storeSlug}-rw52fj.mysharetribe-test.com`;

  return (
    <DashboardLayout>
      <div className="p-4 md:p-8 max-w-4xl mx-auto space-y-8">
        
        {/* Header */}
        <div>
          <p className="text-xs font-bold tracking-wider text-gray-400 uppercase mb-1">Build / General</p>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Domain</h1>
          <p className="text-sm text-gray-500 max-w-xl">
            Configure your marketplace's web address.{' '}
            <Link to="#" className="text-brand-primary hover:text-brand-dark transition-colors inline-flex items-center gap-1">
              Learn how the marketplace domain works. <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </p>
        </div>

        {/* Content */}
        <div className="space-y-6">
          
          {/* Marketplace URL Section */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="p-6 md:p-8 space-y-4">
              <div>
                <h2 className="text-lg font-bold text-gray-900 mb-2">Marketplace URL</h2>
                <a 
                  href={testUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-brand-primary hover:text-brand-dark transition-colors inline-flex items-center gap-1 font-medium text-sm break-all"
                >
                  {testUrl} <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
              <div className="p-4 bg-gray-50 rounded-xl text-sm text-gray-600 border border-gray-100">
                You're in the no-code mode. You can't change the automatically generated Test marketplace URL.
              </div>
            </div>
          </div>

          {/* Custom Domain Section */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="p-6 md:p-8 space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold text-gray-900 mb-1">Custom domain</h2>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-gray-100 text-gray-600 text-xs font-bold uppercase tracking-wider mb-2">
                    <Lock className="w-3 h-3" />
                    Not available
                  </div>
                </div>
              </div>
              <p className="text-sm text-gray-500">
                Test environments don't have custom domain support. Connect a custom domain in your Live environment.
              </p>
            </div>
          </div>

        </div>

      </div>
    </DashboardLayout>
  );
};
