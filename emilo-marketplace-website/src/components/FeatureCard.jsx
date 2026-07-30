import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

export const FeatureCard = ({ feature }) => {
  const isLeft = feature.align === 'left';

  return (
    <div className={`flex flex-col ${isLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-16 py-16`}>
      <ScrollReveal className="w-full lg:w-1/2" direction={isLeft ? 'right' : 'left'}>
        <div className="relative rounded-3xl overflow-hidden shadow-2xl" data-cursor="view">
          <img src={feature.image} alt={feature.title} className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700" />
          <div className="absolute inset-0 bg-brand-primary/10 mix-blend-multiply" />
        </div>
      </ScrollReveal>

      <ScrollReveal className="w-full lg:w-1/2 space-y-6" direction={isLeft ? 'left' : 'right'}>
        <div className="inline-block px-3 py-1 bg-brand-primary/10 text-brand-primary text-sm font-semibold rounded-full">
          {feature.title}
        </div>
        <h3 className="text-3xl md:text-4xl font-bold text-brand-dark leading-tight">
          {feature.heading}
        </h3>
        <p className="text-lg text-gray-600">
          {feature.description}
        </p>
        
        <ul className="space-y-3 pt-4">
          {feature.bullets.map((bullet, idx) => (
            <li key={idx} className="flex items-center gap-3 text-gray-700 font-medium">
              <CheckCircle2 className="w-5 h-5 text-brand-primary" />
              {bullet}
            </li>
          ))}
        </ul>

        <div className="pt-6">
          <a href="#" className="inline-flex items-center gap-2 text-brand-primary font-semibold hover:gap-4 transition-all" data-cursor="open">
            {feature.linkText} <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </ScrollReveal>
    </div>
  );
};
