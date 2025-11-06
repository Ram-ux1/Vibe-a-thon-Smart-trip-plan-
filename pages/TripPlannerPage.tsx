
import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { TripPlan } from '../types';
import { generateTripPlan } from '../services/geminiService';
import useLocalStorage from '../hooks/useLocalStorage';
import useSpeechRecognition from '../hooks/useSpeechRecognition';
import PageLayout from '../components/PageLayout';
import LoadingSpinner from '../components/LoadingSpinner';

const TripPlannerPage: React.FC = () => {
  const [destination, setDestination] = useState('');
  const [days, setDays] = useState(5);
  const [budget, setBudget] = useState(1000);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [tripPlan, setTripPlan] = useState<TripPlan | null>(null);
  const [savedTrips, setSavedTrips] = useLocalStorage<TripPlan[]>('savedTrips', []);

  const { transcript, isListening, startListening, hasRecognitionSupport } = useSpeechRecognition();

  useEffect(() => {
    if (transcript) {
      setDestination(transcript);
    }
  }, [transcript]);

  const handleGeneratePlan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!destination || days <= 0 || budget <= 0) {
      setError("Please fill in all fields with valid values.");
      return;
    }
    setLoading(true);
    setError(null);
    setTripPlan(null);
    try {
      const planData = await generateTripPlan(destination, days, budget);
      setTripPlan({ ...planData, id: new Date().toISOString(), destination, days, budget });
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveTrip = useCallback(() => {
    if (tripPlan && !savedTrips.some(trip => trip.id === tripPlan.id)) {
      setSavedTrips(prevTrips => [...prevTrips, tripPlan]);
    }
  }, [tripPlan, savedTrips, setSavedTrips]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100 } }
  };

  const renderSection = (title: string, content: React.ReactNode) => (
    <motion.div variants={itemVariants} className="bg-white/5 p-6 rounded-xl border border-white/10">
      <h3 className="text-2xl font-bold mb-4 text-pink-400">{title}</h3>
      {content}
    </motion.div>
  );

  return (
    <PageLayout>
      <div className="max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 className="text-4xl font-bold text-center mb-2">Trip Planner</h1>
          <p className="text-center text-gray-400 mb-8">Tell us your travel dreams, and we'll make them a reality.</p>
          <form onSubmit={handleGeneratePlan} className="bg-white/10 p-8 rounded-2xl shadow-lg backdrop-blur-md border border-white/20 space-y-6">
            <div className="relative">
              <label htmlFor="destination" className="block text-sm font-medium text-gray-300 mb-2">Destination</label>
              <input
                id="destination"
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="e.g., Paris, France"
                className="w-full bg-gray-800 border-gray-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
              />
              {hasRecognitionSupport && (
                <button type="button" onClick={startListening} disabled={isListening} className="absolute right-3 top-9 text-gray-400 hover:text-white transition">
                  {isListening ? (
                     <svg className="w-6 h-6 animate-pulse text-red-500" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 9a3 3 0 116 0 3 3 0 01-6 0z"></path></svg>
                  ) : (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"></path></svg>
                  )}
                </button>
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="days" className="block text-sm font-medium text-gray-300 mb-2">Days</label>
                <input
                  id="days"
                  type="number"
                  min="1"
                  value={days}
                  onChange={(e) => setDays(parseInt(e.target.value))}
                  className="w-full bg-gray-800 border-gray-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
                />
              </div>
              <div>
                <label htmlFor="budget" className="block text-sm font-medium text-gray-300 mb-2">Budget ($USD)</label>
                <input
                  id="budget"
                  type="number"
                  min="1"
                  value={budget}
                  onChange={(e) => setBudget(parseInt(e.target.value))}
                  className="w-full bg-gray-800 border-gray-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
                />
              </div>
            </div>
            <motion.button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-bold py-3 px-8 rounded-lg text-lg shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {loading ? 'Generating...' : 'Generate Plan with AI'}
            </motion.button>
          </form>
        </motion.div>

        {loading && <div className="mt-12"><LoadingSpinner /></div>}
        {error && <div className="mt-8 text-center text-red-400 bg-red-900/50 p-4 rounded-lg">{error}</div>}

        {tripPlan && (
          <motion.div
            className="mt-12 space-y-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants} className="text-center">
              <h2 className="text-3xl font-bold">Your Trip to {tripPlan.destination}</h2>
              <motion.button
                onClick={handleSaveTrip}
                disabled={savedTrips.some(trip => trip.id === tripPlan.id)}
                className="mt-4 bg-green-500 text-white font-bold py-2 px-6 rounded-lg shadow-lg disabled:bg-gray-500 disabled:cursor-not-allowed"
                whileHover={{ scale: 1.05 }}
              >
                {savedTrips.some(trip => trip.id === tripPlan.id) ? 'Trip Saved!' : 'Save Trip'}
              </motion.button>
            </motion.div>

            {renderSection('🗓️ Itinerary', (
              <ul className="space-y-4">
                {tripPlan.itinerary.map(item => (
                  <li key={item.day} className="border-l-4 border-purple-400 pl-4">
                    <strong className="text-lg">Day {item.day}: {item.title}</strong>
                    <ul className="list-disc list-inside text-gray-300 mt-1">
                      {item.activities.map((act, i) => <li key={i}>{act}</li>)}
                    </ul>
                  </li>
                ))}
              </ul>
            ))}
            
            {renderSection('🏨 Hotel Suggestions', (
              <ul className="space-y-3">
                {tripPlan.hotels.map((hotel, i) => (
                  <li key={i}>
                    <strong>{hotel.name}</strong>: <span className="text-gray-300">{hotel.description}</span>
                  </li>
                ))}
              </ul>
            ))}

            {renderSection('🍴 Food & Local Tips', (
              <>
                 <h4 className="font-semibold text-lg mb-2 text-indigo-300">Cuisine to Try</h4>
                 <ul className="space-y-3 mb-6">
                    {tripPlan.food.map((food, i) => (
                    <li key={i}>
                        <strong>{food.name}</strong>: <span className="text-gray-300">{food.description}</span>
                    </li>
                    ))}
                 </ul>
                 <h4 className="font-semibold text-lg mb-2 text-indigo-300">Travel Tips</h4>
                 <ul className="list-disc list-inside text-gray-300">
                    {tripPlan.tips.map((tip, i) => <li key={i}>{tip}</li>)}
                 </ul>
              </>
            ))}

          </motion.div>
        )}
      </div>
    </PageLayout>
  );
};

export default TripPlannerPage;
