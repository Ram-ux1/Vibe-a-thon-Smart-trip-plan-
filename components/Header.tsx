import React from 'react';
import { NavLink } from 'react-router-dom';

const Header: React.FC = () => {
  const activeLinkStyle = {
    textDecoration: 'underline',
    color: '#f472b6' // pink-400
  };

  return (
    <header className="bg-gray-800/50 backdrop-blur-sm sticky top-0 z-50">
      <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
        <NavLink to="/" className="text-2xl font-bold text-white">
          SmartTrip ✈️
        </NavLink>
        <div className="space-x-6 text-lg">
          <NavLink
            to="/plan"
            className="text-gray-300 hover:text-white transition"
            style={({ isActive }) => isActive ? activeLinkStyle : undefined}
          >
            Plan Trip
          </NavLink>
          <NavLink
            to="/hotels"
            className="text-gray-300 hover:text-white transition"
            style={({ isActive }) => isActive ? activeLinkStyle : undefined}
          >
            Hotels
          </NavLink>
          <NavLink
            to="/chat"
            className="text-gray-300 hover:text-white transition"
            style={({ isActive }) => isActive ? activeLinkStyle : undefined}
          >
            Chat
          </NavLink>
          <NavLink
            to="/profile"
            className="text-gray-300 hover:text-white transition"
            style={({ isActive }) => isActive ? activeLinkStyle : undefined}
          >
            My Trips
          </NavLink>
        </div>
      </nav>
    </header>
  );
};

export default Header;