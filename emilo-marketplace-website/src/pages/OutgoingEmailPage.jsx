import { useState, useEffect } from 'react';
import { DashboardLayout } from '../components/dashboard/DashboardLayout';
import { Mail, Edit2 } from 'lucide-react';

import { marketplaceSettingsApi } from '../api/marketplaceSettingsApi';

export const OutgoingEmailPage = () => {
  const [storeSlug, setStoreSlug] = useState('giftinglab');
  const [storeName, setStoreName] = useState('GiftingLab');

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const response = await marketplaceSettingsApi.getSettings();
        if (response.status === 'success' && response.data?.settings) {
          const company = response.data.settings.marketplace?.name || localStorage.getItem('companyName') || 'GiftingLab';
          setStoreName(company);
          setStoreSlug(company.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''));
        }
      } catch (err) {
        console.error('Failed to fetch email settings', err);
        const company = localStorage.getItem('companyName') || 'GiftingLab';
        setStoreName(company);
        setStoreSlug(company.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''));
      }
    };
    fetchSettings();
  }, []);

  const senderEmail = `noreply+${storeSlug}-test@mysharetribe-test.com`;
  const senderName = `${storeName} Test`;

  return (
    <DashboardLayout>
      <div className="p-4 md:p-8 max-w-4xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-wider text-gray-400 uppercase mb-1">Build / General</p>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Outgoing email address</h1>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-bold rounded-lg hover:bg-gray-50 transition-colors shadow-sm">
            <Edit2 className="w-4 h-4" /> Edit
          </button>
        </div>

        {/* Content */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="p-6 md:p-8">
            <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Mail className="w-5 h-5 text-gray-400" /> Outgoing email settings
            </h2>
            
            <div className="space-y-8">
              
              {/* Sender email address */}
              <div>
                <label className="block text-sm font-bold text-gray-900 mb-1">Sender email address</label>
                <div className="mt-2 p-3 bg-gray-50 rounded-xl border border-gray-100 mb-2">
                  <span className="font-medium text-gray-800 break-all">{senderEmail}</span>
                </div>
                <p className="text-sm text-gray-500">
                  You can configure an outgoing email address for a Live marketplace.
                </p>
              </div>

              {/* Sender email name */}
              <div>
                <label className="block text-sm font-bold text-gray-900 mb-1">Sender email name</label>
                <div className="mt-2 p-3 bg-gray-50 rounded-xl border border-gray-100 mb-2">
                  <span className="font-medium text-gray-800">{senderName}</span>
                </div>
                <p className="text-sm text-gray-500">
                  In your Test environment, the sender email name will always start with <span className="font-bold text-gray-700">[TEST MODE]</span>.
                </p>
              </div>

            </div>
          </div>
        </div>

      </div>
    </DashboardLayout>
  );
};
