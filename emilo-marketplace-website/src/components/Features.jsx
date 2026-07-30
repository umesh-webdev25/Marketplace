import { featuresData } from '../data/features';
import { FeatureCard } from './FeatureCard';

export const Features = () => {
  return (
    <section className="py-24 bg-brand-bg" id="product">
      <div className="max-w-7xl mx-auto px-6 overflow-hidden">
        {featuresData.map((feature) => (
          <FeatureCard key={feature.id} feature={feature} />
        ))}
      </div>
    </section>
  );
};
