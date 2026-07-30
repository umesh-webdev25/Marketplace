import { ChevronRight, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

export const HelpLinksCard = () => {
  const links = [
    { title: 'Take a tutorial', isExternal: false },
    { title: 'Visit the Help Center', isExternal: true },
    { title: 'Watch a video', isExternal: true },
    { title: 'Send us a message', isExternal: false },
    { title: 'Join our community', isExternal: true },
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 mb-6">
      <h2 className="text-lg font-bold text-gray-900 mb-6">Need help?</h2>
      <div className="space-y-4">
        {links.map((link, idx) => (
          <Link 
            key={idx} 
            to="#" 
            className="flex items-center gap-2 group text-brand-primary hover:text-brand-dark transition-colors"
          >
            <ChevronRight className="w-4 h-4 text-brand-primary group-hover:text-brand-dark transition-colors" />
            <span className="font-medium text-sm">{link.title}</span>
            {link.isExternal && <ExternalLink className="w-3.5 h-3.5 ml-1 text-gray-400 group-hover:text-brand-dark transition-colors" />}
          </Link>
        ))}
      </div>
    </div>
  );
};
