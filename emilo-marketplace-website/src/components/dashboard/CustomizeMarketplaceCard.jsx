import { ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

export const CustomizeMarketplaceCard = () => {
  const links = [
    { title: 'Watch a video' },
    { title: 'Learn more in the Help Center' },
    { title: 'Contact our marketplace experts' },
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 mb-6">
      <h2 className="text-lg font-bold text-gray-900 mb-3">Customize your marketplace</h2>
      <p className="text-gray-500 text-sm mb-6 leading-relaxed">
        GiftingLab can be extended with custom features, advanced integrations, and branded marketplace experiences.
      </p>

      <div className="space-y-4">
        {links.map((link, idx) => (
          <Link 
            key={idx} 
            to="#" 
            className="flex items-center gap-2 group text-brand-primary hover:text-brand-dark transition-colors"
          >
            <span className="font-medium text-sm">{link.title}</span>
            <ExternalLink className="w-3.5 h-3.5 text-gray-400 group-hover:text-brand-dark transition-colors" />
          </Link>
        ))}
      </div>
    </div>
  );
};
