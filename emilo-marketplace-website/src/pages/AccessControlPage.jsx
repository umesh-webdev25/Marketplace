import { useState } from 'react';
import { DashboardLayout } from '../components/dashboard/DashboardLayout';
import { ExternalLink, Save, Store, Users, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { marketplaceSettingsApi } from '../api/marketplaceSettingsApi';

const ToggleRow = ({ id, label, description, linkText, checked, onChange }) => (
  <div className="flex items-start gap-4">
    <div className="pt-1">
      <button
        onClick={() => onChange(id, !checked)}
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2 ${
          checked ? 'bg-brand-primary' : 'bg-gray-200'
        }`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
            checked ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
    <div>
      <label className="text-base font-bold text-gray-900 cursor-pointer block mb-1" onClick={() => onChange(id, !checked)}>
        {label}
      </label>
      <p className="text-sm text-gray-500 leading-relaxed">
        {description}{' '}
        {linkText && (
          <Link to="#" className="text-brand-primary hover:text-brand-dark transition-colors inline-flex items-center gap-1">
            {linkText} <ExternalLink className="w-3 h-3" />
          </Link>
        )}
      </p>
    </div>
  </div>
);

export const AccessControlPage = () => {
  const [isSaving, setIsSaving] = useState(false);
  const [fullSettings, setFullSettings] = useState(null);
  const [settings, setSettings] = useState({
    privateMarketplace: false,
    disableFiles: false,
    approveUsers: false,
    restrictViewing: false,
    restrictPosting: false,
    restrictTransaction: false,
    approveListings: false,
  });

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const response = await marketplaceSettingsApi.getSettings();
        if (response.status === 'success' && response.data?.settings) {
          const fetchedSettings = response.data.settings;
          setFullSettings(fetchedSettings);
          if (fetchedSettings.control) {
            setSettings(prev => ({ ...prev, ...fetchedSettings.control }));
          }
        }
      } catch (err) {
        console.error('Failed to fetch access control settings', err);
      }
    };
    fetchSettings();
  }, []);

  const handleToggle = (id, newValue) => {
    setSettings(prev => ({ ...prev, [id]: newValue }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const updatePayload = {
        ...(fullSettings || {}),
        control: settings
      };
      await marketplaceSettingsApi.updateSettings(updatePayload);
    } catch (err) {
      console.error('Failed to save access control settings', err);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="p-4 md:p-8 max-w-4xl mx-auto space-y-8">
        
        {/* Header */}
        <div>
          <p className="text-xs font-bold tracking-wider text-gray-400 uppercase mb-1">Build / General</p>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Access control</h1>
          <p className="text-sm text-gray-500 max-w-2xl leading-relaxed">
            Control the permissions your marketplace's users have and which data they have access to.{' '}
            <Link to="#" className="text-brand-primary hover:text-brand-dark transition-colors inline-flex items-center gap-1">
              Learn more about access control. <ExternalLink className="w-3.5 h-3.5" />
            </Link> 
          </p>
        </div>

        {/* Form Content Container */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
          
          <div className="p-6 md:p-8 space-y-12 flex-1">
            
            {/* Section 1: Marketplace */}
            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2 border-b border-gray-100 pb-3">
                <Store className="w-5 h-5 text-gray-400" /> Marketplace
              </h2>
              <div className="space-y-6">
                <ToggleRow 
                  id="privateMarketplace"
                  label="Make marketplace private"
                  description="Users need to log in to access listings."
                  linkText="Learn more about private marketplaces."
                  checked={settings.privateMarketplace}
                  onChange={handleToggle}
                />
                <ToggleRow 
                  id="disableFiles"
                  label="Disable file uploads and downloads"
                  description="Users can't upload or download digital files."
                  linkText="Learn more about disabling digital files."
                  checked={settings.disableFiles}
                  onChange={handleToggle}
                />
              </div>
            </div>

            {/* Section 2: Users */}
            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2 border-b border-gray-100 pb-3">
                <Users className="w-5 h-5 text-gray-400" /> Users
              </h2>
              <div className="space-y-6">
                <ToggleRow 
                  id="approveUsers"
                  label="Approve users who want to join"
                  description="New users need operator approval to join the marketplace. You can add a call to action for users to get approved."
                  linkText="Learn more about approval to join."
                  checked={settings.approveUsers}
                  onChange={handleToggle}
                />
                <ToggleRow 
                  id="restrictViewing"
                  label="Restrict rights to view listings"
                  description="New users need permission to view listings. Applicable to private marketplaces only. You can add a call to action for users to get viewing listing rights."
                  linkText="Learn more about viewing rights."
                  checked={settings.restrictViewing}
                  onChange={handleToggle}
                />
                <ToggleRow 
                  id="restrictPosting"
                  label="Restrict posting rights"
                  description="New users need permission to post listings. You can add a call to action for users to get posting rights."
                  linkText="Learn more about posting rights."
                  checked={settings.restrictPosting}
                  onChange={handleToggle}
                />
                <ToggleRow 
                  id="restrictTransaction"
                  label="Restrict transaction rights"
                  description="New users need permission to initiate transactions. You can add a call to action for users to get transaction rights."
                  linkText="Learn more about transaction rights."
                  checked={settings.restrictTransaction}
                  onChange={handleToggle}
                />
              </div>
            </div>

            {/* Section 3: Listings */}
            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2 border-b border-gray-100 pb-3">
                <ShoppingBag className="w-5 h-5 text-gray-400" /> Listings
              </h2>
              <div className="space-y-6">
                <ToggleRow 
                  id="approveListings"
                  label="Approve listings before publishing"
                  description="New listings need operator approval to be published. You can add a call to action for users to get their listing approved."
                  linkText="Learn more about listing approval."
                  checked={settings.approveListings}
                  onChange={handleToggle}
                />
              </div>
            </div>

          </div>

          {/* Footer Actions */}
          <div className="bg-gray-50 px-6 py-4 border-t border-gray-200 flex items-center justify-end gap-4 mt-auto">
            <button className="px-5 py-2 text-sm font-bold text-gray-600 hover:text-gray-900 transition-colors">
              Discard
            </button>
            <button 
              onClick={handleSave}
              className="flex items-center gap-2 px-6 py-2.5 bg-brand-primary text-white text-sm font-bold rounded-xl shadow-sm hover:bg-brand-primaryHover transition-all disabled:opacity-70 disabled:cursor-not-allowed"
              disabled={isSaving}
            >
              {isSaving ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" /> Save changes
                </>
              )}
            </button>
          </div>

        </div>

      </div>
    </DashboardLayout>
  );
};
