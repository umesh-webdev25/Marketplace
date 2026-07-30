import { motion, AnimatePresence } from 'framer-motion';

export const MarketplacePreview = ({ activeTab }) => {
  return (
    <div className="mt-12 relative w-full max-w-6xl mx-auto perspective-1000">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab.id}
          initial={{ opacity: 0, rotateX: 10, y: 20 }}
          animate={{ opacity: 1, rotateX: 0, y: 0 }}
          exit={{ opacity: 0, rotateX: -10, y: -20 }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl overflow-hidden shadow-2xl border border-gray-100 bg-white"
        >
          {/* Browser Header */}
          <div className="h-12 bg-gray-50 border-b border-gray-100 flex items-center px-4 gap-4">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-gray-300" />
              <div className="w-3 h-3 rounded-full bg-gray-300" />
              <div className="w-3 h-3 rounded-full bg-gray-300" />
            </div>
            <div className="flex-1 bg-white border border-gray-200 rounded-md h-7 flex items-center px-3">
              <span className="text-xs text-gray-400">yourmarketplace.com/{activeTab.id}</span>
            </div>
          </div>
          
          <div className="relative">
            <img 
              src={activeTab.image} 
              alt={activeTab.label} 
              className="w-full h-[500px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent flex flex-col justify-end p-10">
              <h3 className="text-3xl font-bold text-white mb-2">{activeTab.title}</h3>
              <p className="text-white/80 max-w-xl text-lg">{activeTab.description}</p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
