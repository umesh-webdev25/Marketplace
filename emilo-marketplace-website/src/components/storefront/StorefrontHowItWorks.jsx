import { Search, WandSparkles, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export const StorefrontHowItWorks = ({ storeData }) => {
  const primaryColor = storeData.primaryColor || '#6B46C1';
  const brandName = storeData.name || 'GiftingLab';

  const steps = [
    {
      icon: Search,
      title: "Find the perfect gift",
      description: "Browse gifts by occasion, recipient, category, and price.",
      buttonText: "Explore gifts"
    },
    {
      icon: WandSparkles,
      title: "Personalize your order",
      description: "Add names, photos, messages, and packaging preferences.",
      buttonText: "Customize gift"
    },
    {
      icon: ShieldCheck,
      title: "Send it securely",
      description: "Complete payment and let trusted sellers handle delivery.",
      buttonText: "Start gifting"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
          >
            How {brandName} works
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-600"
          >
            Find, personalize, and send meaningful gifts in a few simple steps.
          </motion.p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div 
                key={idx}
                variants={itemVariants}
                className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col items-center text-center group"
              >
                <div 
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: `${primaryColor}15`, color: primaryColor }}
                >
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600 mb-8 flex-1">{step.description}</p>
                <button 
                  className="w-full py-3 px-6 rounded-xl font-bold text-white shadow-md transition-transform hover:scale-[1.02]"
                  style={{ backgroundColor: primaryColor }}
                >
                  {step.buttonText}
                </button>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
};
