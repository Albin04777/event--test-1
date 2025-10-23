import React, { useState } from 'react';
import { Calendar, MapPin, Clock, Search, User, Menu, X, ChevronRight, Star, TrendingUp, Download, CreditCard, Check, Filter } from 'lucide-react';


const Footer = ({ setCurrentView, setSelectedCategory }) => (
  <footer className="bg-gray-900 text-white py-12 mt-16">
    <div className="max-w-7xl mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Calendar className="text-white" size={24} />
            </div>
            <span className="text-xl font-bold">EventHub</span>
          </div>
          <p className="text-gray-400">
            Your premier destination for discovering and booking amazing events.
          </p>
        </div>
        
        <div>
          <h3 className="font-bold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-400">
            <li><button onClick={() => setCurrentView('home')} className="hover:text-white">Home</button></li>
            <li><button onClick={() => setCurrentView('events')} className="hover:text-white">Browse Events</button></li>
            <li><button className="hover:text-white">About Us</button></li>
            <li><button className="hover:text-white">Contact</button></li>
          </ul>
        </div>
        
        <div>
          <h3 className="font-bold mb-4">Categories</h3>
          <ul className="space-y-2 text-gray-400">
            {categories.slice(1, 5).map(cat => (
              <li key={cat}>
                <button onClick={() => {
                  setSelectedCategory(cat);
                  setCurrentView('events');
                }} className="hover:text-white">
                  {cat}
                </button>
              </li>
            ))}
          </ul>
        </div>
        
        <div>
          <h3 className="font-bold mb-4">Support</h3>
          <ul className="space-y-2 text-gray-400">
            <li><button className="hover:text-white">Help Center</button></li>
            <li><button className="hover:text-white">Terms of Service</button></li>
            <li><button className="hover:text-white">Privacy Policy</button></li>
            <li><button className="hover:text-white">Refund Policy</button></li>
          </ul>
        </div>
      </div>
      
      <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
        <p>© 2025 EventHub. All rights reserved.</p>
      </div>
    </div>
  </footer>
);
const categories = ['All', 'Music', 'Sports', 'Arts', 'Tech', 'Health', 'Business', 'Education', 'Food & Drink', 'Community'];
export default Footer;

