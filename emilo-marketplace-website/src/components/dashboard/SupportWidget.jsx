import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, HelpCircle, PhoneCall, HeadphonesIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

export const SupportWidget = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating Button */}
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 p-4 rounded-full bg-[#A855F7] text-white shadow-lg hover:shadow-xl transition-all hover:scale-110 flex items-center justify-center focus:outline-none focus:ring-4 focus:ring-purple-300"
        aria-label="Open support panel"
      >
        <MessageCircle className="w-6 h-6" />
        {/* Unread Badge */}
        <span className="absolute top-0 right-0 w-5 h-5 bg-red-500 rounded-full border-2 border-white flex items-center justify-center text-[10px] font-bold text-white">
          1
        </span>
      </button>

      {/* Support Panel Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-50 flex flex-col"
          >
            {/* Panel Header */}
            <div className="bg-[#A855F7] p-5 text-white flex items-center justify-between">
              <h3 className="font-bold text-lg">How can we help?</h3>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-white/20 rounded-full transition-colors"
                aria-label="Close support panel"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Panel Content */}
            <div className="p-4 space-y-2 flex-1">
              <Link to="#" className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors group">
                <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center text-[#A855F7] group-hover:bg-[#A855F7] group-hover:text-white transition-colors">
                  <HelpCircle className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">Visit Help Center</p>
                  <p className="text-xs text-gray-500">Find answers and guides</p>
                </div>
              </Link>
              <Link to="#" className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors group">
                <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center text-[#A855F7] group-hover:bg-[#A855F7] group-hover:text-white transition-colors">
                  <HeadphonesIcon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">Contact Support</p>
                  <p className="text-xs text-gray-500">Send us a message</p>
                </div>
              </Link>
              <Link to="#" className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors group">
                <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center text-[#A855F7] group-hover:bg-[#A855F7] group-hover:text-white transition-colors">
                  <PhoneCall className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">Book a Call</p>
                  <p className="text-xs text-gray-500">Talk to our experts</p>
                </div>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
