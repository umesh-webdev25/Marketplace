import { Search } from 'lucide-react';
import { motion } from 'framer-motion';

export const StorefrontHero = ({ storeData }) => {
  const quickTags = ['Birthday', 'Anniversary', 'Wedding', 'Personalized', 'Corporate'];
  const primaryColor = storeData.primaryColor || '#6B46C1';

  return (
    <section className="relative w-full overflow-hidden bg-brand-dark py-20 md:py-32 flex items-center justify-center">
      {/* Background Gradients & Blurred Circles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-brand-primary/20 blur-[100px]"></div>
        <div className="absolute top-[40%] -right-[10%] w-[40%] h-[60%] rounded-full bg-brand-primaryHover/20 blur-[120px]"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-brand-dark/90"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col items-center text-center">
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-6"
        >
          Find the perfect gift <br className="hidden md:block" /> for every moment.
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-lg md:text-xl text-brand-light/80 max-w-2xl mb-10"
        >
          Discover thoughtful gifts, personalized products, and memorable experiences from trusted sellers.
        </motion.p>

        {/* Search Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full max-w-[650px] relative flex flex-col sm:flex-row gap-2"
        >
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input 
              type="text" 
              className="w-full pl-12 pr-4 py-4 rounded-xl md:rounded-l-xl md:rounded-r-none border-none bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-primary shadow-lg text-lg"
              placeholder="What gift are you looking for?"
            />
          </div>
          <button 
            className="w-full sm:w-auto px-8 py-4 text-white font-bold rounded-xl md:rounded-r-xl md:rounded-l-none shadow-lg transition-transform hover:scale-[1.02] text-lg flex items-center justify-center gap-2 shrink-0"
            style={{ backgroundColor: primaryColor }}
          >
            Search
          </button>
        </motion.div>

        {/* Quick Tags */}
        <motion.div 
          initial={{ opacity: 0, opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <span className="text-sm font-medium text-gray-400">Popular:</span>
          {quickTags.map(tag => (
            <button 
              key={tag}
              className="px-4 py-1.5 rounded-full border border-white/20 text-white/80 text-sm font-medium hover:bg-white/10 hover:text-white transition-colors backdrop-blur-sm"
            >
              {tag}
            </button>
          ))}
        </motion.div>

      </div>
    </section>
  );
};
