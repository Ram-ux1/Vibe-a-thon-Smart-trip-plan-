import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageLayout from '../components/PageLayout';

const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  const heroText = "Plan your dream trip with AI ✈️";
  const sentence = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        delay: 0.5,
        staggerChildren: 0.08,
      },
    },
  };
  const letter = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  return (
    <PageLayout>
      <div className="flex flex-col items-center justify-center min-h-[80vh] text-center">
        <motion.h1
          className="text-5xl md:text-7xl font-extrabold mb-8 drop-shadow-lg"
          variants={sentence}
          initial="hidden"
          animate="visible"
        >
          {heroText.split("").map((char, index) => (
            <motion.span key={char + "-" + index} variants={letter}>
              {char}
            </motion.span>
          ))}
        </motion.h1>
        <motion.p className="text-lg md:text-xl text-gray-300 mb-12 max-w-2xl">
          Let SmartTrip's intelligent AI craft your perfect itinerary, find the best hotels, and uncover hidden gems. Your adventure starts here.
        </motion.p>
        <motion.button
          onClick={() => navigate('/plan')}
          className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-bold py-3 px-8 rounded-full text-lg shadow-lg"
          whileHover={{ scale: 1.1, boxShadow: '0px 0px 20px rgb(236, 72, 153)' }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 400, damping: 17 }}
        >
          Plan My Trip
        </motion.button>
      </div>
    </PageLayout>
  );
};

export default LandingPage;