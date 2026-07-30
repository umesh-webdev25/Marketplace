import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

import { StorefrontHeader } from '../components/storefront/StorefrontHeader';
import { StorefrontHero } from '../components/storefront/StorefrontHero';
import { StorefrontHowItWorks } from '../components/storefront/StorefrontHowItWorks';
import { StorefrontCategories } from '../components/storefront/StorefrontCategories';
import { StorefrontVideo } from '../components/storefront/StorefrontVideo';
import { StorefrontFooter } from '../components/storefront/StorefrontFooter';

export const Storefront = () => {
  const { storeSlug } = useParams();
  const [storeData, setStoreData] = useState({
    name: '',
    tagline: '',
    about: '',
    primaryColor: '#6B46C1', // Brand Primary
    logo: ''
  });

  useEffect(() => {
    // Simulate fetching store configuration from the backend using storeSlug
    const saved = localStorage.getItem('marketplaceConfig');
    if (saved) {
      setStoreData(JSON.parse(saved));
    } else {
      const dbCompany = localStorage.getItem('companyName');
      if (dbCompany) {
        setStoreData(prev => ({ ...prev, name: dbCompany }));
      }
    }
  }, [storeSlug]);

  return (
    <div className="min-h-screen bg-gray-50 font-sans selection:bg-brand-primary/30 selection:text-brand-dark w-full overflow-x-hidden">
      
      {/* Top Banner (Emilo attribution) */}
      <div className="bg-brand-dark text-white text-xs py-2 text-center flex items-center justify-center gap-2 w-full">
        Powered by 
        <img src="/EMILO-LOGO-WEB-RGB-PNG.png" alt="eMILO" className="h-4 brightness-0 invert opacity-80" />
      </div>

      <StorefrontHeader storeData={storeData} />
      
      <main className="w-full">
        <StorefrontHero storeData={storeData} />
        <StorefrontHowItWorks storeData={storeData} />
        <StorefrontCategories storeData={storeData} />
        <StorefrontVideo storeData={storeData} />
      </main>

      <StorefrontFooter storeData={storeData} />
      
    </div>
  );
};
