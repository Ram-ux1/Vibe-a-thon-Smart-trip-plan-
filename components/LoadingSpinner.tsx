
import React from 'react';
import { motion } from 'framer-motion';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center space-y-4">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          repeat: Infinity,
          duration: 2,
          ease: 'linear',
        }}
        className="w-16 h-16 text-5xl"
      >
        🌍
      </motion.div>
      <p className="text-lg text-gray-300 animate-pulse">Generating your smart trip...</p>
    </div>
  );
};

export default LoadingSpinner;
