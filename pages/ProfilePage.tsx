
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useLocalStorage from '../hooks/useLocalStorage';
import { TripPlan } from '../types';
import PageLayout from '../components/PageLayout';

const ProfilePage: React.FC = () => {
  const [savedTrips, setSavedTrips] = useLocalStorage<TripPlan[]>('savedTrips', []);

  const handleDeleteTrip = (id: string) => {
    setSavedTrips(savedTrips.filter(trip => trip.id !== id));
  };

  return (
    <PageLayout>
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8">My Saved Trips</h1>
        {savedTrips.length === 0 ? (
          <div className="text-center text-gray-400 py-16 bg-white/5 rounded-2xl">
            <p className="text-2xl mb-4">✈️</p>
            <p>You haven't saved any trips yet.</p>
            <p>Go plan a new adventure!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {savedTrips.map(trip => (
                <motion.div
                  key={trip.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.3 } }}
                  className="bg-white/10 p-6 rounded-2xl shadow-lg backdrop-blur-md border border-white/20 flex flex-col"
                >
                  <div className="flex-grow">
                    <h2 className="text-2xl font-bold text-pink-400">{trip.destination}</h2>
                    <p className="text-gray-300">{trip.days} Days | Budget: ${trip.budget}</p>
                    <div className="mt-4 border-t border-white/20 pt-4">
                        <h3 className="font-semibold mb-2">Quick Look:</h3>
                        <p className="text-sm text-gray-400">
                           - {trip.itinerary.length} days of activities
                        </p>
                        <p className="text-sm text-gray-400">
                           - {trip.hotels.length} hotel suggestions
                        </p>
                         <p className="text-sm text-gray-400">
                           - {trip.food.length} food recommendations
                        </p>
                    </div>
                  </div>
                  <div className="mt-6 flex justify-end">
                    <motion.button
                      onClick={() => handleDeleteTrip(trip.id)}
                      className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Delete
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </PageLayout>
  );
};

export default ProfilePage;
