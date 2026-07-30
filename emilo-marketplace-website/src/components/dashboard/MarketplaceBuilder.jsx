import { useState, useEffect } from 'react';
import { Upload, Store, Palette, Save, ArrowRight, Type, AlignLeft } from 'lucide-react';
import { motion } from 'framer-motion';

const COLOR_SWATCHES = [
  { name: 'Purple', class: 'bg-purple-600', value: '#9333ea' },
  { name: 'Blue', class: 'bg-blue-600', value: '#2563eb' },
  { name: 'Green', class: 'bg-green-600', value: '#16a34a' },
  { name: 'Red', class: 'bg-red-600', value: '#dc2626' },
  { name: 'Orange', class: 'bg-orange-500', value: '#f97316' },
  { name: 'Pink', class: 'bg-pink-500', value: '#ec4899' },
  { name: 'Dark', class: 'bg-gray-900', value: '#111827' }
];

export const MarketplaceBuilder = () => {
  const [isSaving, setIsSaving] = useState(false);
  
  const [storeData, setStoreData] = useState(() => {
    const saved = localStorage.getItem('marketplaceConfig');
    if (saved) {
      return JSON.parse(saved);
    }
    const defaultName = localStorage.getItem('companyName') || '';
    return {
      name: defaultName,
      tagline: '',
      about: '',
      logo: null,
      primaryColor: '#9333ea'
    };
  });

  // Save to localStorage automatically on change
  useEffect(() => {
    localStorage.setItem('marketplaceConfig', JSON.stringify(storeData));
  }, [storeData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setStoreData(prev => ({ ...prev, [name]: value }));
  };

  const handleColorSelect = (colorValue) => {
    setStoreData(prev => ({ ...prev, primaryColor: colorValue }));
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Create a temporary object URL for the live preview
      const imageUrl = URL.createObjectURL(file);
      setStoreData(prev => ({ ...prev, logo: imageUrl }));
    }
  };

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
    }, 1000);
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
      
      {/* LEFT SIDE: BUILDER FORM */}
      <div className="xl:col-span-7 space-y-6">
        
        {/* Basic Info */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex items-center gap-3">
            <div className="p-2 bg-brand-light rounded-lg text-brand-primary">
              <Store className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">Basic Information</h2>
              <p className="text-sm text-gray-500">Name and describe your marketplace.</p>
            </div>
          </div>
          <div className="p-6 space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Marketplace Name</label>
              <div className="relative">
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
              <p className="mt-2 text-sm text-gray-500 flex items-center flex-wrap gap-1 bg-gray-50 p-2 rounded-lg border border-gray-100">
                <span className="font-medium text-gray-700">Your Store URL:</span> 
                <span className="text-brand-primary font-medium break-all">
                  {window.location.origin}/store/{storeData.name ? storeData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '') : 'your-store'}
                </span>
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Tagline</label>
              <div className="relative">
                <AlignLeft className="w-5 h-5 text-gray-400 absolute left-3 top-3" />
                <input
                  type="text"
                  name="tagline"
                  value={storeData.tagline}
                  onChange={handleChange}
                  placeholder="e.g. The best corporate gifts in town"
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-brand-primary focus:border-transparent outline-none transition-all"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Branding & Logo */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex items-center gap-3">
            <div className="p-2 bg-brand-light rounded-lg text-brand-primary">
              <Upload className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">Logo & Branding</h2>
              <p className="text-sm text-gray-500">Upload your marketplace logo.</p>
            </div>
          </div>
          <div className="p-6">
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:bg-gray-50 hover:border-brand-primary transition-all cursor-pointer relative overflow-hidden group">
              <input 
                type="file" 
                accept="image/*" 
                onChange={handleLogoUpload}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" 
              />
              {storeData.logo ? (
                <div className="flex flex-col items-center">
                  <img src={storeData.logo} alt="Logo Preview" className="h-16 object-contain mb-4" />
                  <p className="text-sm font-medium text-brand-primary">Click to change logo</p>
                </div>
              ) : (
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-brand-light text-brand-primary flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <Upload className="w-5 h-5" />
                  </div>
                  <p className="text-sm font-medium text-gray-900 mb-1">Click or drag image to upload</p>
                  <p className="text-xs text-gray-500">PNG, JPG or SVG (Max 5MB)</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Theme & Colors */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex items-center gap-3">
            <div className="p-2 bg-brand-light rounded-lg text-brand-primary">
              <Palette className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">Color Theme</h2>
              <p className="text-sm text-gray-500">Choose a primary color for your buttons and accents.</p>
            </div>
          </div>
          <div className="p-6">
            <div className="flex flex-wrap gap-4">
              {COLOR_SWATCHES.map((color) => (
                <button
                  key={color.value}
                  onClick={() => handleColorSelect(color.value)}
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${color.class} ${
                    storeData.primaryColor === color.value 
                      ? 'ring-4 ring-offset-2 ring-gray-900 scale-110' 
                      : 'hover:scale-110 ring-1 ring-black/10'
                  }`}
                  aria-label={color.name}
                />
              ))}
            </div>
          </div>
        </div>

        {/* About Section */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex items-center gap-3">
            <div className="p-2 bg-brand-light rounded-lg text-brand-primary">
              <AlignLeft className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">About Store</h2>
              <p className="text-sm text-gray-500">Write a detailed description for your customers.</p>
            </div>
          </div>
          <div className="p-6">
            <textarea
              name="about"
              value={storeData.about}
              onChange={handleChange}
              rows={4}
              placeholder="Tell your customers what makes your marketplace special..."
              className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-brand-primary focus:border-transparent outline-none transition-all resize-none"
            />
          </div>
        </div>

        {/* Save Bar */}
        <div className="flex items-center justify-end gap-4 pt-4">
          <button className="px-6 py-2.5 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-colors">
            Discard Changes
          </button>
          <button 
            onClick={handleSave}
            className="flex items-center gap-2 px-8 py-2.5 text-white text-sm font-bold rounded-xl shadow-md hover:shadow-lg transition-all"
            style={{ backgroundColor: storeData.primaryColor }}
          >
            {isSaving ? (
              <span className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Saving...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Save className="w-4 h-4" /> Save & Build
              </span>
            )}
          </button>
        </div>

      </div>

      {/* RIGHT SIDE: LIVE PREVIEW */}
      

    </div>
  );
};
