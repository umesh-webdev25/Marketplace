export const BookDemoCard = () => {
  return (
    <div className="bg-gradient-to-br from-brand-dark to-brand-primary rounded-2xl shadow-md p-6 text-white relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-brand-light/20 rounded-full blur-xl -ml-8 -mb-8"></div>
      
      <div className="relative z-10">
        <div className="flex -space-x-2 mb-4">
          <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100" alt="Team member" className="w-10 h-10 rounded-full border-2 border-brand-dark object-cover" />
          <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=100" alt="Team member" className="w-10 h-10 rounded-full border-2 border-brand-dark object-cover" />
          <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100" alt="Team member" className="w-10 h-10 rounded-full border-2 border-brand-dark object-cover" />
        </div>
        
        <h3 className="text-xl font-bold mb-2">Book a call with our team</h3>
        <p className="text-sm text-brand-light opacity-90 mb-6">
          Get a personalized walkthrough of the marketplace platform and learn how to scale your gifting business.
        </p>
        
        <button className="w-full py-2.5 bg-white text-brand-primary font-bold text-sm rounded-xl hover:bg-gray-50 transition-colors shadow-sm">
          Book a Call
        </button>
      </div>
    </div>
  );
};
