import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageLayout from '../components/PageLayout';
import BookingModal from '../components/BookingModal';
import { Hotel } from '../types';

const sampleHotels: Hotel[] = [
  { id: 1, name: "The Himalayan Heights", location: "Manali, Himachal Pradesh", price: 3200, rating: 4.6, image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" },
  { id: 2, name: "Sunset Beach Resort", location: "Goa", price: 4500, rating: 4.8, image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1025&q=80" },
  { id: 3, name: "Royal Palace Hotel", location: "Jaipur, Rajasthan", price: 3800, rating: 4.5, image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=872&q=80" },
  { id: 4, name: "Mountain View Cottage", location: "Manali, Himachal Pradesh", price: 2500, rating: 4.3, image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" },
  { id: 5, name: "Goan Paradise Villa", location: "Goa", price: 6000, rating: 4.9, image: "https://images.unsplash.com/photo-1561501900-3701fa6a0864?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" },
  { id: 6, name: "Desert Mirage", location: "Jaipur, Rajasthan", price: 4200, rating: 4.7, image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" },
  { id: 7, name: "Sea Breeze Inn", location: "Mumbai, Maharashtra", price: 5500, rating: 4.4, image: "https://images.unsplash.com/photo-1596436889106-be35e843f974?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" },
  { id: 8, name: "Capital View Hotel", location: "Delhi", price: 4800, rating: 4.2, image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" },
];

const HotelBookingPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [priceFilter, setPriceFilter] = useState(6000);
  const [ratingFilter, setRatingFilter] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedHotel, setSelectedHotel] = useState<Hotel | null>(null);

  const filteredHotels = useMemo(() => {
    return sampleHotels.filter(hotel => {
      const matchesSearch = hotel.location.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesPrice = hotel.price <= priceFilter;
      const matchesRating = hotel.rating >= ratingFilter;
      return matchesSearch && matchesPrice && matchesRating;
    });
  }, [searchTerm, priceFilter, ratingFilter]);

  const handleBookNow = (hotel: Hotel) => {
    setSelectedHotel(hotel);
    setIsModalOpen(true);
  };
  
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <PageLayout>
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-4">Explore & Book Your Stay</h1>
        <p className="text-center text-gray-400 mb-8">Find the perfect accommodation for your next adventure.</p>

        {/* Filters */}
        <div className="bg-white/10 p-6 rounded-2xl shadow-lg backdrop-blur-md border border-white/20 mb-8 flex flex-col md:flex-row gap-6 items-center">
          <div className="w-full md:w-1/3">
             <label htmlFor="search" className="block text-sm font-medium text-gray-300 mb-2">Search by City</label>
            <input
              id="search"
              type="text"
              placeholder="e.g., Goa"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full bg-gray-800 border-gray-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
            />
          </div>
          <div className="w-full md:w-1/3">
            <label htmlFor="price" className="block text-sm font-medium text-gray-300 mb-2">Max Price: ₹{priceFilter}</label>
            <input
              id="price"
              type="range"
              min="2000"
              max="6000"
              step="100"
              value={priceFilter}
              onChange={e => setPriceFilter(Number(e.target.value))}
              className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
            />
          </div>
          <div className="w-full md:w-1/3">
            <label className="block text-sm font-medium text-gray-300 mb-2">Min Rating</label>
            <div className="flex space-x-2">
              {[1, 2, 3, 4, 5].map(star => (
                <button
                  key={star}
                  onClick={() => setRatingFilter(star)}
                  className={`px-3 py-1 rounded-full text-sm transition ${ratingFilter === star ? 'bg-pink-500 text-white' : 'bg-gray-700 hover:bg-gray-600'}`}
                >
                  {star}★+
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Hotels Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredHotels.length > 0 ? filteredHotels.map(hotel => (
              <motion.div
                key={hotel.id}
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                layout
                className="bg-white/10 rounded-2xl shadow-lg backdrop-blur-md border border-white/20 overflow-hidden flex flex-col"
              >
                <img src={hotel.image} alt={hotel.name} className="w-full h-56 object-cover" />
                <div className="p-6 flex-grow flex flex-col">
                  <h3 className="text-2xl font-bold text-pink-400">{hotel.name}</h3>
                  <p className="text-gray-300 mb-4">{hotel.location}</p>
                  <div className="flex justify-between items-center mt-auto">
                    <p className="text-lg font-semibold">₹{hotel.price} / night</p>
                    <p className="text-lg font-bold text-yellow-400">{hotel.rating} ★</p>
                  </div>
                  <motion.button
                    onClick={() => handleBookNow(hotel)}
                    className="mt-4 w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-bold py-2 px-4 rounded-lg"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Book Now
                  </motion.button>
                </div>
              </motion.div>
            )) : (
                <p className="text-center col-span-full text-gray-400 text-xl py-10">No hotels match your criteria. Try adjusting the filters!</p>
            )}
          </AnimatePresence>
        </div>
      </div>
      <BookingModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} hotel={selectedHotel} />
    </PageLayout>
  );
};

export default HotelBookingPage;
