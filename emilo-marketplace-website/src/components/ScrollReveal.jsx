import { motion } from 'framer-motion';
import { useIntersection } from '../hooks/useIntersection';

export const ScrollReveal = ({ children, className, direction = 'up', delay = 0 }) => {
  const { ref, isVisible } = useIntersection({ threshold: 0.1 });

  const directions = {
    up: { y: 50, x: 0 },
    down: { y: -50, x: 0 },
    left: { x: 50, y: 0 },
    right: { x: -50, y: 0 },
    none: { x: 0, y: 0 }
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, ...directions[direction] }}
      animate={{
        opacity: isVisible ? 1 : 0,
        x: isVisible ? 0 : directions[direction].x,
        y: isVisible ? 0 : directions[direction].y,
      }}
      transition={{ duration: 0.8, delay, ease: [0.25, 0.1, 0.25, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
