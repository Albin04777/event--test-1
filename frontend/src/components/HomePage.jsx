import React, { useState } from 'react';
import { Calendar, MapPin, Clock, Search, User, Menu, X, ChevronRight, Star, TrendingUp, Download, CreditCard, Check, Filter } from 'lucide-react';
import Hero from './Hero';
import EventCard from './EventCard';
import { sampleEvents } from '../data/sampleEvents';


const HomePage = ({ searchQuery, setSearchQuery, setCurrentView, selectedCategory, setSelectedCategory, setSelectedEvent }) => (
  <div>
    <Hero searchQuery={searchQuery} setSearchQuery={setSearchQuery} setCurrentView={setCurrentView} />
    
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold mb-6">Browse by Category</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => {
              setSelectedCategory(cat);
              setCurrentView('events');
            }}
            className="p-4 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl hover:shadow-md transition text-center"
          >
            <div className="font-semibold text-gray-800">{cat}</div>
          </button>
        ))}
      </div>
    </div>

    <div className="bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-2 mb-6">
          <TrendingUp className="text-orange-500" size={28} />
          <h2 className="text-3xl font-bold">Trending Events</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sampleEvents.filter(e => e.trending).map(event => (
            <EventCard 
              key={event.id} 
              event={event} 
              onClick={(e) => {
                setSelectedEvent(e);
                setCurrentView('details');
              }}
            />
          ))}
        </div>
      </div>
    </div>

    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold">Upcoming Events</h2>
        <button 
          onClick={() => setCurrentView('events')}
          className="text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-1"
        >
          View All <ChevronRight size={20} />
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sampleEvents.slice(0, 6).map(event => (
          <EventCard 
            key={event.id} 
            event={event} 
            onClick={(e) => {
              setSelectedEvent(e);
              setCurrentView('details');
            }}
          />
        ))}
      </div>
    </div>
  </div>
);
export default HomePage;
const categories = ['Music', 'Sports', 'Arts', 'Tech', 'Health', 'Business', 'Education'];
