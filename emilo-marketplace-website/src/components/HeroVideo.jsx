import { motion } from "framer-motion";
import { Play } from "lucide-react";

export const HeroVideo = () => {
  return (
    <div className="relative w-full mt-10 perspective-1000">
      <motion.div
        initial={{ rotateX: 20, opacity: 0, y: 50 }}
        animate={{ rotateX: 0, opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
        className="relative shadow-2xl bg-white w-full"
        style={{ transformStyle: "preserve-3d" }}
      >
        <div
          className="relative group cursor-pointer w-full h-[350px] md:h-[800px] overflow-hidden bg-white"
          data-cursor="play"
        >
          <img
            src="/authlogo.jpg"
            alt="Dashboard Preview"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
      </motion.div>
    </div>
  );
};
