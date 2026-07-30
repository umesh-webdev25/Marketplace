import { MagneticButton } from './MagneticButton';
import { ScrollReveal } from './ScrollReveal';

export const CTA = () => {
  return (
    <section className="py-32 bg-white relative overflow-hidden" id="pricing">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-tr from-brand-primary/20 to-brand-accent/10 rounded-full blur-3xl opacity-50 pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <ScrollReveal>
          <h2 className="text-5xl md:text-7xl font-bold text-brand-dark mb-6 tracking-tight leading-tight">
            Ready to build your <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-accent">gifting empire?</span>
          </h2>
        </ScrollReveal>
        
        <ScrollReveal delay={0.2}>
          <p className="text-xl text-gray-500 mb-10 max-w-2xl mx-auto">
            Join thousands of successful founders. Launch your gifting platform today with a 14-day free trial. No credit card required.
          </p>
        </ScrollReveal>
        
        <ScrollReveal delay={0.4} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <MagneticButton className="w-full sm:w-auto bg-brand-primary text-white px-10 py-5 rounded-full text-xl font-medium hover:bg-brand-primaryHover transition-all shadow-xl hover:shadow-brand-primary/30" data-cursor="open">
            Start Free Trial
          </MagneticButton>
          <MagneticButton className="w-full sm:w-auto bg-brand-primary text-white px-10 py-5 rounded-full text-xl font-medium hover:bg-brand-primaryHover transition-all shadow-xl" data-cursor="play">
            Book a Demo
          </MagneticButton>
        </ScrollReveal>
      </div>
    </section>
  );
};
