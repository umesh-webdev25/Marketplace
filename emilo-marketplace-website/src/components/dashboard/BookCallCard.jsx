import { ExternalLink } from 'lucide-react';

export const BookCallCard = () => {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 mb-6">
      
      {/* Overlapping Avatars */}
      <div className="flex -space-x-3 mb-6">
        <img className="w-10 h-10 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150" alt="Support agent" />
        <img className="w-10 h-10 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150" alt="Support agent" />
        <img className="w-10 h-10 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150" alt="Support agent" />
        <img className="w-10 h-10 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150" alt="Support agent" />
      </div>

      <h2 className="text-lg font-bold text-gray-900 mb-3">Book a call with us</h2>
      <p className="text-gray-500 text-sm mb-6 leading-relaxed">
        Book a demo call with our team to learn more about GiftingLab and how we can support your marketplace.
      </p>

      <button className="flex items-center justify-center gap-2 w-full py-2.5 bg-brand-primary text-white text-sm font-bold rounded-lg hover:bg-brand-primaryHover transition-colors shadow-sm">
        Book a call
        <ExternalLink className="w-4 h-4" />
      </button>
    </div>
  );
};
