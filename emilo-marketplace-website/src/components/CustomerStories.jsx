import { ScrollReveal } from './ScrollReveal';
import { storiesData } from '../data/stories';
import { MagneticButton } from './MagneticButton';

export const CustomerStories = () => {
  return (
    <section className="py-32 bg-brand-primary text-white rounded-t-[3rem] -mt-10 relative z-20">
      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Trusted by top gifting brands</h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">Join thousands of entrepreneurs who have built their businesses on our platform.</p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {storiesData.map((story, idx) => (
            <ScrollReveal key={story.id} delay={idx * 0.2}>
              <div className="bg-white text-brand-dark border border-gray-100 shadow-xl p-8 rounded-3xl hover:shadow-2xl transition-all group cursor-pointer" data-cursor="view">
                <div className="h-48 mb-8 overflow-hidden rounded-2xl relative">
                  <img src={story.image} alt={story.businessName} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-black/20" />
                </div>
                
                <div className="flex items-center gap-4 mb-6">
                  <img src={story.logo} alt="Logo" className="w-12 h-12 rounded-full border-2 border-white/20" />
                  <div>
                    <h4 className="font-bold text-lg">{story.businessName}</h4>
                    <p className="text-sm text-gray-500">{story.country}</p>
                  </div>
                </div>
                
                <p className="text-gray-600 italic mb-8 h-24">
                  {story.description}
                </p>
                
                <button className="bg-brand-primary text-white px-6 py-2 rounded-full font-semibold hover:bg-brand-primaryHover transition-colors inline-block mt-4 shadow-sm">
                  Read full story →
                </button>
              </div>
            </ScrollReveal>
          ))}
        </div>
        
        <ScrollReveal delay={0.6} className="mt-20 text-center">
          <MagneticButton className="bg-white text-brand-primary px-8 py-4 rounded-full text-lg font-medium hover:bg-gray-50 transition-all shadow-xl hover:shadow-lg border-none">
            View all stories
          </MagneticButton>
        </ScrollReveal>
      </div>
    </section>
  );
};
