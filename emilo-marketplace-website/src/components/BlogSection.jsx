import { blogsData } from '../data/blogs';
import { ScrollReveal } from './ScrollReveal';

export const BlogSection = () => {
  return (
    <section className="py-32 bg-white" id="resources">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl font-bold text-brand-dark mb-4">Latest insights</h2>
            <p className="text-xl text-gray-500 max-w-xl">Learn how to build, launch, and scale your marketplace from the experts.</p>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <button className="bg-brand-primary text-white px-6 py-3 rounded-full font-semibold hover:bg-brand-primaryHover transition-colors">
              View all articles →
            </button>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogsData.map((blog, idx) => (
            <ScrollReveal key={blog.id} delay={idx * 0.2}>
              <div className="group cursor-pointer" data-cursor="open">
                <div className="relative h-64 mb-6 rounded-2xl overflow-hidden">
                  <img 
                    src={blog.image} 
                    alt={blog.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-brand-dark uppercase tracking-wider">
                    {blog.category}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-brand-dark mb-3 group-hover:text-brand-primary transition-colors">
                  {blog.title}
                </h3>
                <p className="text-gray-500 mb-4 line-clamp-2">
                  {blog.description}
                </p>
                <div className="text-brand-primary font-semibold flex items-center gap-2 group-hover:gap-4 transition-all">
                  Read article <span className="text-xl">→</span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
