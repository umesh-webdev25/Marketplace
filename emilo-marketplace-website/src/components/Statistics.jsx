import { useEffect, useState } from 'react';
import { useIntersection } from '../hooks/useIntersection';
import { ScrollReveal } from './ScrollReveal';

const Counter = ({ end, suffix = '', label }) => {
  const [count, setCount] = useState(0);
  const { ref, isVisible } = useIntersection({ threshold: 0.5 });

  useEffect(() => {
    if (!isVisible) return;
    let start = 0;
    const duration = 2000;
    const stepTime = Math.abs(Math.floor(duration / end));
    
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === end) clearInterval(timer);
    }, stepTime);

    return () => clearInterval(timer);
  }, [isVisible, end]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-5xl md:text-7xl font-bold text-brand-dark mb-2">
        {count}{suffix}
      </div>
      <div className="text-lg text-gray-500 font-medium">{label}</div>
    </div>
  );
};

export const Statistics = () => {
  const stats = [
    { end: 100, suffix: '+', label: 'Countries' },
    { end: 1000, suffix: '+', label: 'Gifts Sent' },
    { end: 50, suffix: 'M+', label: 'Monthly GMV' },
    { end: 10, suffix: '+', label: 'Years Experience' }
  ];

  return (
    <section className="py-32 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal className="grid grid-cols-2 md:grid-cols-4 gap-12">
          {stats.map((stat, idx) => (
            <Counter key={idx} end={stat.end} suffix={stat.suffix} label={stat.label} />
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
};
