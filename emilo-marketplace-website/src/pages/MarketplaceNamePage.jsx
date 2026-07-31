import { useState, useEffect } from 'react';
import { DashboardLayout } from '../components/dashboard/DashboardLayout';
import { Type, Upload, Save, Fingerprint } from 'lucide-react';
import { authApi } from '../api/authApi';
import { marketplaceSettingsApi } from '../api/marketplaceSettingsApi';

export const MarketplaceNamePage = () => {
  const [isSaving, setIsSaving] = useState(false);
  const [fullSettings, setFullSettings] = useState(null);
  const [storeData, setStoreData] = useState({
    name: '',
    logo: null,
    id: ''
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const authData = await authApi.getMe();
        let userId = 'MKT-001';
        if (authData?.status === 'success' && authData.data?.user) {
          userId = authData.data.user._id;
        }

        const settingsResponse = await marketplaceSettingsApi.getSettings();
        if (settingsResponse.status === 'success' && settingsResponse.data?.settings) {
          const settings = settingsResponse.data.settings;
          setFullSettings(settings);
          setStoreData({
            name: settings.marketplace?.name || localStorage.getItem('companyName') || '',
            logo: settings.marketplace?.logo || null,
            id: userId
          });
        }
      } catch (err) {
        console.error('Failed to fetch marketplace data', err);
      }
    };
    fetchData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setStoreData(prev => ({ ...prev, [name]: value }));
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setStoreData(prev => ({ ...prev, logo: imageUrl }));
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    
    try {
      if (storeData.name) {
        localStorage.setItem('companyName', storeData.name);
      }

      const updatePayload = {
        ...(fullSettings || {}),
        marketplace: {
          name: storeData.name,
          logo: storeData.logo
        }
      };

      await marketplaceSettingsApi.updateSettings(updatePayload);
    } catch (err) {
      console.error('Failed to save settings', err);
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
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Marketplace name & brand</h1>
          <p className="text-sm text-gray-500 max-w-xl">
            Manage your marketplace's identity, including the name your users will see, and your brand logo.
          </p>
        </div>

        {/* Content */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="p-6 md:p-8 space-y-8">
            
            {/* ID Field (Read Only) */}
            <div>
              <label className="block text-sm font-bold text-gray-900 mb-1">Marketplace ID</label>
              <p className="text-sm text-gray-500 mb-3">Your unique marketplace identifier. This cannot be changed.</p>
              <div className="relative max-w-md">
                <Fingerprint className="w-5 h-5 text-gray-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={storeData.id}
                  disabled
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-100 border border-gray-200 rounded-xl text-gray-500 font-mono text-sm cursor-not-allowed"
                />
              </div>
            </div>

            {/* Name Field */}
            <div>
              <label className="block text-sm font-bold text-gray-900 mb-1">Marketplace name</label>
              <p className="text-sm text-gray-500 mb-3">This name will be visible to all your users.</p>
              <div className="relative max-w-md">
                <Type className="w-5 h-5 text-gray-400 absolute left-3 top-3" />
                <input
                  type="text"
                  name="name"
                  value={storeData.name}
                  onChange={handleChange}
                  placeholder="e.g. My Awesome Gifts"
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-brand-primary focus:border-transparent outline-none transition-all"
                />
              </div>
            </div>

            {/* Logo Field */}
            <div>
              <label className="block text-sm font-bold text-gray-900 mb-1">Company image / Logo</label>
              <p className="text-sm text-gray-500 mb-3">Upload a square image. Recommended size: 512x512px.</p>
              
              <div className="flex items-start gap-6">
                {/* Logo Preview */}
                <div className="w-24 h-24 rounded-2xl border border-gray-200 bg-gray-50 flex items-center justify-center overflow-hidden shrink-0">
                  {storeData.logo ? (
                    <img src={storeData.logo} alt="Marketplace Logo" className="w-full h-full object-contain" />
                  ) : (
                    <span className="text-2xl font-bold text-gray-300">
                      {storeData.name ? storeData.name.charAt(0).toUpperCase() : 'M'}
                    </span>
                  )}
                </div>

                {/* Upload Button */}
                <div className="flex-1">
                  <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:bg-gray-50 hover:border-brand-primary transition-all cursor-pointer relative overflow-hidden group max-w-md">
                    <input 
                      type="file" 
                      accept="image/*" 
                      onChange={handleLogoUpload}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" 
                    />
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 rounded-full bg-brand-light text-brand-primary flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                        <Upload className="w-4 h-4" />
                      </div>
                      <p className="text-sm font-bold text-gray-900">Upload new image</p>
                      <p className="text-xs text-gray-500 mt-1">PNG, JPG or SVG (Max 5MB)</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
          
          {/* Footer Actions */}
          <div className="bg-gray-50 px-6 py-4 border-t border-gray-200 flex items-center justify-end gap-4">
            <button className="px-5 py-2 text-sm font-bold text-gray-600 hover:text-gray-900 transition-colors">
              Discard
            </button>
            <button 
              onClick={handleSave}
              className="flex items-center gap-2 px-6 py-2.5 bg-brand-primary text-white text-sm font-bold rounded-xl shadow-sm hover:bg-brand-primaryHover transition-all disabled:opacity-70 disabled:cursor-not-allowed"
              disabled={isSaving || !storeData.name.trim()}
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
