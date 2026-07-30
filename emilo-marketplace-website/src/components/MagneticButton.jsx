import { motion } from 'framer-motion';
import { useMagnetic } from '../hooks/useMagnetic';

export const MagneticButton = ({ children, className, onClick, pull = 0.3, ...props }) => {
  const { ref, position } = useMagnetic(pull);

  return (
    <motion.button
      ref={ref}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
      className={`relative overflow-hidden ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </motion.button>
  );
};
