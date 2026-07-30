import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { MarketplaceTabs } from '../components/MarketplaceTabs';
import { Features } from '../components/Features';
import { CustomerStories } from '../components/CustomerStories';
import { Statistics } from '../components/Statistics';
import { BlogSection } from '../components/BlogSection';
import { FAQ } from '../components/FAQ';
import { CTA } from '../components/CTA';
import { Footer } from '../components/Footer';

export const Home = () => {
  return (
    <div className="relative selection:bg-brand-primary/30 selection:text-brand-dark">
      <Navbar />
      
      <main>
        <Hero />
        <MarketplaceTabs />
        <Features />
        <CustomerStories />
        <Statistics />
        <BlogSection />
        <FAQ />
        <CTA />
      </main>

      <Footer />
    </div>
  );
};
