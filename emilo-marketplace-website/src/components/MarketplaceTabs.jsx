import { useState } from 'react';
import { motion } from 'framer-motion';
import { tabsData } from '../data/tabs';
import { MarketplacePreview } from './MarketplacePreview';
import { ScrollReveal } from './ScrollReveal';

export const MarketplaceTabs = () => {
  const [activeTab, setActiveTab] = useState(tabsData[0]);

  return (
    <section className="py-32 bg-white" id="solutions">
      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-brand-dark mb-4">The perfect gift for any occasion.</h2>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto">From curated physical products to unforgettable experiences, we provide the specific tools to scale your gifting.</p>
        </ScrollReveal>

        <ScrollReveal delay={0.2} className="flex flex-wrap justify-center gap-2 mb-8">
          {tabsData.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab)}
              className={`relative px-6 py-3 rounded-full text-sm font-medium transition-colors ${
                activeTab.id === tab.id ? 'text-white' : 'text-gray-600 hover:text-brand-dark hover:bg-gray-50'
              }`}
              data-cursor="open"
            >
              {activeTab.id === tab.id && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-brand-dark rounded-full"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          ))}
        </ScrollReveal>

        <ScrollReveal delay={0.4}>
          <MarketplacePreview activeTab={activeTab} />
        </ScrollReveal>
      </div>
    </section>
  );
};
