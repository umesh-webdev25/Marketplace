import { motion } from 'framer-motion';
import { MagneticButton } from './MagneticButton';
import { HeroVideo } from './HeroVideo';
import { ScrollReveal } from './ScrollReveal';

export const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden min-h-screen flex flex-col justify-center">
      {/* Background Gradients & Blurs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-brand-primary/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse" />
      <div className="absolute top-40 right-20 w-96 h-96 bg-brand-accent/10 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse" style={{ animationDelay: '2s' }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        <ScrollReveal>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-primary/10 text-brand-primary text-sm font-semibold mb-8">
            <span className="w-2 h-2 rounded-full bg-brand-primary animate-ping" />
            V2.0 is now live
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-brand-dark mb-6 leading-tight max-w-4xl mx-auto">
            Build your dream <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-accent">gifting platform</span> in minutes.
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <p className="text-lg md:text-xl text-brand-dark/70 mb-10 max-w-2xl mx-auto">
            The most powerful platform to launch, manage, and scale your personalized gifting experience. No coding required.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.3} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
          <MagneticButton 
            className="w-full sm:w-auto bg-brand-primary text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-brand-primaryHover transition-all shadow-lg hover:shadow-brand-primary/30"
            data-cursor="open"
          >
            Start for free
          </MagneticButton>
          <MagneticButton 
            className="w-full sm:w-auto bg-brand-primary text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-brand-primaryHover transition-all shadow-lg hover:shadow-brand-primary/30 border-none"
            data-cursor="play"
          >
            Watch demo
          </MagneticButton>
        </ScrollReveal>
      </div>

      <ScrollReveal delay={0.4} className="relative z-10 w-full">
        <HeroVideo />
      </ScrollReveal>
    </section>
  );
};
