import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Hotel } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  hotel: Hotel | null;
}

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, hotel }) => {
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [name, setName] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [guests, setGuests] = useState(1);

  useEffect(() => {
    if (isOpen) {
      // Reset form when modal opens
      setIsConfirmed(false);
      setName('');
      setCheckIn('');
      setGuests(1);
    }
  }, [isOpen]);

  if (!hotel) return null;

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setIsConfirmed(true);
    setTimeout(() => {
      onClose();
    }, 2000); // Close modal after 2 seconds
  };
  
  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  const modalVariants = {
    hidden: { scale: 0.9, opacity: 0, y: 50 },
    visible: { scale: 1, opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 30 } },
    exit: { scale: 0.9, opacity: 0, y: 50, transition: { duration: 0.2 } },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={onClose}
        >
          <motion.div
            variants={modalVariants}
            className="bg-gray-800/80 border border-white/20 rounded-2xl p-8 shadow-lg max-w-md w-full relative"
            onClick={(e) => e.stopPropagation()}
          >
            <AnimatePresence mode="wait">
              {isConfirmed ? (
                 <motion.div
                    key="confirmation"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="text-center py-10"
                >
                    <div className="text-6xl mb-4">✅</div>
                    <h2 className="text-2xl font-bold text-green-400 mb-2">Booking Confirmed!</h2>
                    <p className="text-gray-300">Check your email for details. Enjoy your stay at {hotel.name}!</p>
                </motion.div>
              ) : (
                <motion.div key="form">
                  <h2 className="text-3xl font-bold mb-2 text-pink-400">{hotel.name}</h2>
                  <p className="text-gray-400 mb-6">{hotel.location}</p>
                  
                  <form onSubmit={handleConfirmBooking} className="space-y-4">
                     <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">Full Name</label>
                        <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} required className="w-full bg-gray-700 border-gray-600 rounded-lg p-2 text-white focus:ring-2 focus:ring-purple-500" />
                    </div>
                     <div>
                        <label htmlFor="checkin" className="block text-sm font-medium text-gray-300 mb-1">Check-in Date</label>
                        <input type="date" id="checkin" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} required className="w-full bg-gray-700 border-gray-600 rounded-lg p-2 text-white focus:ring-2 focus:ring-purple-500" />
                    </div>
                     <div>
                        <label htmlFor="guests" className="block text-sm font-medium text-gray-300 mb-1">Number of Guests</label>
                        <input type="number" id="guests" min="1" value={guests} onChange={(e) => setGuests(Number(e.target.value))} required className="w-full bg-gray-700 border-gray-600 rounded-lg p-2 text-white focus:ring-2 focus:ring-purple-500" />
                    </div>
                    <div className="flex justify-between items-center pt-4">
                       <p className="text-xl font-bold">Total: ₹{hotel.price}</p>
                       <div className="flex space-x-2">
                          <motion.button type="button" onClick={onClose} className="bg-gray-600 text-white font-bold py-2 px-4 rounded-lg" whileHover={{scale: 1.05}} whileTap={{scale: 0.95}}>
                            Cancel
                          </motion.button>
                          <motion.button type="submit" className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-2 px-4 rounded-lg" whileHover={{scale: 1.05}} whileTap={{scale: 0.95}}>
                            Confirm Booking
                          </motion.button>
                       </div>
                    </div>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default BookingModal;
