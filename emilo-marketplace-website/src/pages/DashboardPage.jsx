import { DashboardLayout } from '../components/dashboard/DashboardLayout';
import { WelcomeSection } from '../components/dashboard/WelcomeSection';
import { TestMarketplaceCard } from '../components/dashboard/TestMarketplaceCard';
import { SetupChecklistCard } from '../components/dashboard/SetupChecklistCard';
import { GoLiveCard } from '../components/dashboard/GoLiveCard';
import { HelpLinksCard } from '../components/dashboard/HelpLinksCard';
import { BookCallCard } from '../components/dashboard/BookCallCard';
import { CustomizeMarketplaceCard } from '../components/dashboard/CustomizeMarketplaceCard';
import { motion } from 'framer-motion';

export const DashboardPage = () => {
  return (
    <DashboardLayout>
      <div className="p-4 md:p-8 max-w-7xl mx-auto">
        
        {/* Welcome Heading */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <WelcomeSection />
        </motion.div>

        {/* Two Column Grid */}
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-start">
          
          {/* Left Column - 65% on large screens */}
          <motion.div 
            className="w-full lg:w-[65%]"
            initial="hidden"
            animate="visible"
            variants={{
              visible: { transition: { staggerChildren: 0.1 } }
            }}
          >
            <motion.div variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}>
              <TestMarketplaceCard />
            </motion.div>
            <motion.div variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}>
              <SetupChecklistCard />
            </motion.div>
            <motion.div variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}>
              <GoLiveCard />
            </motion.div>
          </motion.div>

          {/* Right Column - 35% on large screens */}
          <motion.div 
            className="w-full lg:w-[35%] flex flex-col gap-6"
            initial="hidden"
            animate="visible"
            variants={{
              visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } }
            }}
          >
            <motion.div variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}>
              <HelpLinksCard />
            </motion.div>
            <motion.div variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}>
              <BookCallCard />
            </motion.div>
            <motion.div variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}>
              <CustomizeMarketplaceCard />
            </motion.div>
          </motion.div>

        </div>
      </div>
    </DashboardLayout>
  );
};
